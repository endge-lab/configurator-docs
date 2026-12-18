---
description: "Vocab — документ внешнего справочника: Payload и REST provider, ETag и IndexedDB-кэш, mock, output pipeline, использование в Composition и SFC, миграция legacy-документов."
---

# Справочники (Vocab)

Vocab — source-first документ внешнего справочника. Сохраняемый `source` описывает provider, необязательный Mock и упорядоченный output pipeline. Композиционный вызов остаётся коротким: `vocab('categories')` ссылается на Vocab по его стабильному `identity`.

Каноническая версия контракта:

```text
sourceVersion: 1
```

```ts
defineVocab({
  provider: payload({
    baseUrl: env('ENDPOINT_VOCABS_SERVICE'),
    collection: 'categories',
    auth: { mode: 'inherit' },
  }),

  mock: mock('demo-fixtures').path('lookups.categories'),

  outputs: {
    items: output()
      .from(response())
      .dataView('normalize-categories')
      .convert('normalize-code'),
  },
})
```

`outputs.items` обязателен и после всех преобразований должен вернуть массив.

## Provider

В `sourceVersion: 1` поддерживаются Payload- и REST-provider. Добавление REST совместимо: версия Source не меняется.

### Payload

```ts
provider: payload({
  baseUrl: env('ENDPOINT_VOCABS_SERVICE'),
  collection: 'groups',
  auth: { mode: 'profile', profile: 'keycloak-default' },
})
```

`provider` необязателен. Vocab без provider допустим, если данные приходят только из Mock. `baseUrl` принимает строку или `env('NAME')`; `collection` задаёт Payload collection slug. Auth использует `inherit`, `none` либо конкретный профиль.

Live reader агрегирует все страницы Payload и нормализует корневой массив либо объект `{ docs: [...] }` в одно raw-значение. Затем применяется output pipeline.

### REST

REST-provider читает полный JSON-снимок словаря одним `GET`. Поля имеют те же имена и смысл, что в REST Query:

```ts
defineVocab({
  provider: rest({
    endpoint: env('ENDPOINT_LOCAL_API'),
    path: '/vocabs/airlines',
    method: 'GET',
    auth: { mode: 'inherit' },
  }),

  cache: { storage: 'indexeddb' },

  outputs: {
    items: output().from(response('items')),
  },
})
```

- `endpoint` — строка или `env('NAME')`; `path` добавляется к нему, абсолютный URL в `path` заменяет endpoint.
- `method` необязателен и допускает только `GET`.
- `auth` — `inherit`, `none` или `{ mode: 'profile', profile: '<identity>' }`. Дополнительные поля auth, `headers`, `body` и `timeoutMs` первая версия не принимает.
- Неизвестное поле, другой метод или пустой endpoint — ошибка компиляции.
- `response('items')` выбирает массив по пути ответа, `response()` — корень. Итоговый `items` обязан быть массивом, пустой массив валиден.

## Кэш REST-снимка

Политика `vocab(...).policy(...)` определяет момент обращения к сети, а `cache.storage` — сохранение снимка между перезагрузками. Без блока `cache` снимок живёт только в памяти runtime. Блок `cache` допустим только для REST: Payload по-прежнему загружается постранично, и тег отдельной страницы не описывает весь словарь.

Снимок содержит итоговый `items`, полученный от сервера `ETag` и время подтверждения свежести; они записываются одной записью IndexedDB. Credentials в снимок не попадают. Запись привязана к рабочему пространству и фасетам, пользователю и профилю авторизации, effective locale, режиму данных, полному URL и fingerprint Source вместе с DataView и Converter.

| Ответ provider | Поведение |
| --- | --- |
| `200` | Pipeline выполняется и проверяется, затем снимок и `ETag` заменяются целиком |
| `304` на `If-None-Match` | Используется сохранённый массив, обновляется только время подтверждения; pipeline не повторяется, уже активное значение повторно не публикуется |
| `304` без подходящего снимка | Повторяется обычный `GET` |
| Без `ETag` | Работает обычная политика свежести, условный запрос не отправляется |
| Ошибка, невалидный JSON или `items` не массив | Последний валидный снимок сохраняется |
| `401` / `403` | Снимок этого scope удаляется, fallback на прежние данные не выполняется |

- `cache-first` после перезагрузки гидратирует Raph из сохранённого снимка без сети, пока снимок свеж по `maxAgeMs`.
- `network-first` всегда проверяет снимок условным `GET`; для ручной проверки удобно `vocab('airlines').policy({ strategy: 'network-first' })`.
- При сетевой ошибке сохранённый снимок используется только с явным `onError: 'use-cache'`.
- Смена контекста, `reset` и `invalidate` блокируют публикацию ответа, начатого раньше. Пересоздание runtime может перечитать валидный снимок из IndexedDB; явный `invalidate` удаляет снимки словаря.
- Если IndexedDB недоступен, словарь продолжает работать с кэшем в памяти.
- Mock Preview не вызывает HTTP и не читает live-снимки.

Для условного запроса с другого origin сервер должен разрешить заголовок `If-None-Match` (`Access-Control-Allow-Headers`) и открыть `ETag` (`Access-Control-Expose-Headers`). Runtime отправляет запрос с `cache: 'no-store'`, поэтому HTTP-кэш браузера не подменяет проверку снимка.

## Mock и dot-path

```ts
mock: mock('demo-fixtures')
```

Эта форма читает весь JSON-документ. Путь внутрь fixture задаётся через точечную JSON-нотацию:

```ts
mock: mock('demo-fixtures').path('lookups.categories')
```

Числовой сегмент обращается к элементу массива: `groups.0.items`. Отсутствующий явно указанный Mock-документ или путь является ошибкой компиляции/runtime, а не пустым значением.

В Mock Runtime действуют отдельные правила:

- provider, его Auth и сетевой transport не инициализируются;
- при явной Mock-ссылке читается fixture и применяется тот же output pipeline;
- без Mock-ссылки штатный результат Vocab — `[]`;
- SSE-подписки в mock-режиме не запускаются.

Таким образом Mock Preview не требует Keycloak только потому, что Vocab имеет live provider.

## Output pipeline

Pipeline сохраняет порядок вызовов и допускает чередование DataView и Converter:

```ts
outputs: {
  items: output()
    .from(response())
    .dataView('unwrap-docs')
    .convert('normalize-codes', { trim: true })
    .dataView('only-active'),
}
```

`.convert(identity, options?)` получает текущее значение целиком и вызывается один раз. Если требуется обработать каждый элемент массива, это явно описывается внутри DataView. Async Converter не поддерживается.

Query использует тот же ordered-transform контракт. Поле Query artifact `dataViews` временно сохраняется только как compatibility projection для старых клиентов.

## Использование в Composition

```ts
defineComposition({
  data: {
    categories: vocab('categories'),
    products: vocab('products'),
    groups: vocab('groups').policy({
      strategy: 'stale-while-revalidate',
      maxAgeMs: 300_000,
      onError: 'use-cache',
    }),
  },

  runtimes: {
    schedule: component('schedule'),
  },
})
```

Имя слева — публичный alias Composition, аргумент `vocab(...)` — identity документа. Compiler сохраняет эту связь в Program artifact; runtime не перечитывает Domain и не компилирует Vocab source повторно.

Если `.policy(...)` отсутствует, используется `cache-first`, `maxAgeMs: null`, `onError: 'fail'`.

## Cache и consumers

Канонический runtime path строится по identity:

```text
vocabs.<identity>
```

На переходный релиз дополнительно публикуется alias `vocabs.<provider.collection>`. Новый код не должен зависеть от этого alias.

Composition, Filter и Action conditions читают уже разрешённое значение по identity. Они не создают собственные transport-загрузки. Параллельные запросы одного Vocab объединяются в один in-flight request.

## Component SFC

SFC обращается к публичному alias ближайшей Composition:

```vue
<Select
  :value="item.category"
  :options="vocab('categories', {
    valuePath: 'code',
    labelPath: 'description',
  })"
/>
```

Первый аргумент здесь — alias `Composition.data`, а не обязательно физическая identity. Runtime разрешает его через compiled Composition catalog и подписывается на `vocabs.<identity>`.

## Configurator

Редактор Vocab содержит вкладки «Общее», «Форма», «Source», «Артефакт» и «Диагностика». Source в Monaco — единственный сохраняемый источник истины; artifact и diagnostics пересобираются из него.

«Форма» редактирует тот же Source по секциям «Источник» (без live-провайдера, Payload или REST; endpoint строкой или переменной окружения, путь, метод, авторизация), «Данные» (путь к массиву `items`, пустой путь — корень ответа) и «Кэш» (IndexedDB для REST). Каждое изменение меняет только свой узел Source: комментарии, Mock, преобразования и остальные настройки сохраняются. Сложный `outputs.items` форма показывает как настроенный в Source. При ошибках Source форма показывает диагностику и не перезаписывает документ.

«Полная загрузка словаря» является authoring-действием: она проверяет актуальный Source, выполняет безусловный запрос к Payload или REST provider без чтения и записи снимка, применяет pipeline и показывает итоговый `items` JSON. Поэтому эта команда может запросить авторизацию даже тогда, когда Runtime Preview запускается в mock-режиме.

Контекстное меню корня «Словари» умеет создать или обновить JSON Mock: оно предварительно загружает raw-ответ каждого provider-backed Vocab — до 10 элементов Payload либо REST-ответ с сокращённым до 10 элементов массивом `items` — сохраняет их под ключами identity и добавляет в source ссылки `mock(...).path('<identity>')`. Для REST Mock повторяет форму ответа, поэтому тот же `response(path)` работает в mock-режиме. Существующие ключи других сценариев сохраняются, а перезаписываемые Vocab-ключи подтверждаются до записи.

## Миграция legacy-документов

Совместимый backend-релиз формирует `sourceVersion: 1` и `source` из прежних `collection_slug`, `service_base_url` и `auth_profile_id`. Значение вида `{ENDPOINT_NAME}` становится `env('ENDPOINT_NAME')`; обычный URL остаётся строкой.

Пока действует совместимый релиз, legacy-поля могут присутствовать рядом с source, но редактор и Core считают source каноническим. После миграции всех consumers cleanup-релиз удаляет legacy JSON-ключи и relation `auth_profile_id`; обратная миграция восстанавливает схему, но не потерянные legacy-значения.

## Граница ответственности

- Domain хранит Vocab source.
- Compiler проверяет ссылки, pipeline и итоговый массив, создавая Program artifact.
- Composition определяет момент активации зависимости.
- `Endge.vocabs` выполняет provider или Mock-ветку, дедуплицирует загрузки и владеет REST-снимками в памяти и IndexedDB.
- Raph хранит значения по `vocabs.<identity>`.
- Runtime consumers читают artifact/cache и не обращаются к persisted source.
