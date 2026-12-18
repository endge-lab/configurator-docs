---
description: "Один справочник через REST Vocab или несколько списков из одного REST Query. Source, форма Configurator и проверка ETag с IndexedDB."
---

# Справочники по REST с ETag

Для отдельного списка, который компонент читает через `vocab(...)`, создайте
Vocab с REST-источником. Если один GET возвращает несколько списков и сервер
выдаёт общий `ETag`, создайте один Query с именованными outputs. Composition
включит кэш ответа и направит каждый список в нужное поле Store.

## Один справочник в форме Configurator

Создайте Vocab `airlines`. Во вкладке **Форма** выберите источник **REST**,
укажите endpoint и путь `/vocabs/airlines`. Для ответа вида
`{ "items": [...] }` задайте путь к массиву `items`. Для массива в корне
ответа оставьте путь пустым. В секции **Кэш** включите IndexedDB.

Например, для открытого API с переменной окружения `ENDPOINT_API` форма
запишет эквивалент такого Source.

```ts
defineVocab({
  provider: rest({
    endpoint: env('ENDPOINT_API'),
    path: '/vocabs/airlines',
    method: 'GET',
    auth: { mode: 'none' },
  }),
  cache: { storage: 'indexeddb' },
  outputs: { items: output().from(response('items')) },
})
```

Для авторизованного API выберите режим авторизации в соответствии с
настройками приложения. Подключите зависимость в `data` Composition.
Чтобы проверять свежесть при каждой загрузке зависимости, задайте
`airlines: vocab('airlines').policy({ strategy: 'network-first' })`.
Компонент читает результат через `vocab('airlines')`. Параметры политики и
поля формы описаны в [справочнике Vocab](/reference/vocab).

## Несколько списков из одного GET

Допустим, `GET /vocabs` возвращает объект с массивами `stations` и
`jurisdictionRules`. Сохраните этот Query с identity `slot-vocabs`.

```ts
defineQuery({
  kind: 'rest',
  request: {
    endpoint: env('ENDPOINT_API'),
    path: '/vocabs',
    method: 'GET',
    auth: { mode: 'none' },
  },
  outputs: {
    stations: output().from(response('stations')),
    jurisdictionRules: output().from(response('jurisdictionRules')),
  },
})
```

Создайте Store `slot-directory` с двумя изменяемыми полями.

```ts
defineStore({
  data: {
    stations: value([]),
    jurisdictionRules: value([]),
  },
})
```

В Composition укажите место хранения HTTP-снимка в `.cache(...)` и свяжите
outputs с полями Store через `.storeTo(...)`. В этом примере запрос
запускается при монтировании Composition.

```ts
defineComposition({
  data: {
    directory: store('slot-directory').isolated(),
  },
  runtimes: {
    vocabs: query('slot-vocabs')
      .cache({ storage: 'indexeddb', strategy: 'network-first' })
      .storeTo(data('directory'), {
        stations: output('stations'),
        jurisdictionRules: output('jurisdictionRules'),
      }),
  },
  hooks: [onMount().run('vocabs')],
})
```

При `304` Runtime восстанавливает тело ответа из IndexedDB, заново
вычисляет оба outputs и записывает их в Store. Один GET с общим тегом
проверяет весь снимок. Для независимой проверки каждого списка API должен
отдавать их отдельными GET с собственными тегами. Тогда у каждого Query
будет свой снимок.

Если параметры GET зависят от поля Store, передайте его через
`.withProps(...)` и запустите Query через
`onChange(fromData('alias.path')).run('vocabs')`. Наблюдайте за полем,
которое задаёт параметры запроса, например за выбранным сезоном.
[Запрос по полю Store](/reference/composition#запрос-по-полю-store)
· [Параметры кэша Query](/reference/composition#кэш-ответа-query)

## Как проверить

1. Запустите Composition в Runtime Preview с live-данными. В Network
   найдите первый `200` и заголовок `ETag`.
2. Повторите запуск с теми же параметрами и контекстом. Проверьте
   `If-None-Match` в запросе, `304` в ответе и значения в Vocab или Store.
   С IndexedDB повторите проверку после перезагрузки страницы.
3. Измените данные в тестовом источнике так, чтобы сервер сменил тег.
   Следующий запуск должен получить `200` и показать обновлённые данные.

При запросах к другому origin сервер должен разрешить
`If-None-Match` через `Access-Control-Allow-Headers` и открыть
`ETag` через `Access-Control-Expose-Headers`. Команда «Полная загрузка
словаря» в Configurator проверяет сам REST-источник без кэша. Условный GET
проверяйте в Runtime Preview.

Если вы создаёте эти документы через MCP, используйте Source соответствующих
документов Vocab, Query, Store и Composition. Сохраните Query и Store перед
Composition, затем проверьте диагностику и выполните три шага выше.
[Правила авторинга через MCP](/agents/authoring-rules#cache-rest-response)
