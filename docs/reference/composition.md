---
description: "Composition собирает документы в исполняемый runtime-граф: активация, contextSwitch, режим данных, runtime-ноды, props, outputs и persistence."
---

# Composition

Core `1.2.0-dev.15`: `controller(identity).withProps(...).withDependencies(...)` добавляет code-owned runtime; `onEvent(...).command(alias,command,input)` направляет событие. [Controllers](/reference/controllers), [полный linked пример](/guides/collection-window).

Серверная пагинация, параметры запроса и границы Table: [сквозной рецепт](/sfc-tables/server-paging). Серверную загрузку через Query можно собрать; готового server mode встроенного пагинатора нет.

Composition собирает доменные документы в исполняемый runtime-граф: создаёт runtime-ноды, связывает их props и outputs, управляет запуском и публикует результаты в Store. Она описывает оркестрацию, но не layout и не способ визуализации компонентов.

Значения в `.withProps({...})` поддерживают [общие функциональные выражения](/reference/value-expressions), включая типы, числа, строки, коллекции, DateTime и Duration. Специальные readers Composition перечислены ниже. Операции преобразуют значения связи, но не запускают runtime-ноды и не заменяют hooks.

## Полный пример

```ts
defineComposition({
  activateOn: startup(),

  data: {
    application: store('application-data'),
    categories: vocab('item-categories').policy({
      strategy: 'cache-first',
      maxAgeMs: 300_000,
      onError: 'use-cache',
    }),
  },

  resources: {
    theme: style('application-theme'),
    common: i18n('application-common-default'),
  },

  runtimes: {
    filters: filter('items-filter')
      .persist({ key: 'items-filter-state' }),

    filterPanel: filterView('filters')
      .fields(['from', 'to'])
      .component('items-filter-panel'),

    request: query('items-query')
      .withProps({
        filter: fromOutput('filters', 'request'),
      })
      .storeTo(data('application'), {
        rows: output('rows'),
      }),

    table: component('items-table')
      .persist({ key: 'items-table-state' })
      .withProps({
        rows: fromData('application.rows'),
      }),
  },

  hooks: [
    onMount().run('request'),
    onChange('filters.request').debounce(200).run('request'),
  ],

  outputs: {
    table: output().fromRuntime('table'),
    rows: output().fromRuntime('request').select('rows'),
  },
})
```

## Активация

`activateOn` задаётся для всей Composition, scope или отдельной runtime-ноды:

```ts
activateOn: startup()
query('items-query').activateOn(manual())
```

- `startup()` активирует узел вместе с родительским scope;
- `manual()` оставляет его неактивным до явной активации;
- локальный `.activateOn(...)` переопределяет унаследованный режим.

`onMount().run(...)` нельзя направить на runtime с ручной активацией.

### Параметры ручной активации

Зарегистрируйте дочернюю композицию в родителе и укажите, что она открывается по требованию:

```ts
runtimes: {
  flightInspector: composition('slot-flight-inspector')
    .activateOn(manual())
    .withProps({ rowId: prop('selectedRowId'), seasonCode: prop('seasonCode') }),
},
```

В родителе объявите `selectedRowId` и `seasonCode` как строковые props. Компилятор проверяет, что обязательные входы дочерней композиции связаны через `.withProps(...)`. Если значение поставляет только маршрут, объявите вход с `.optional()` и проверьте его в маршруте перед активацией.

В дочерней композиции объявите входы и используйте их в запросе:

```ts
defineComposition({
  props: defineProps({
    rowId: field('String'),
    seasonCode: field('String'),
  }),
  runtimes: {
    flight: query('slot-flight-by-id').withProps({
      rowId: prop('rowId'),
      seasonCode: prop('seasonCode'),
    }),
  },
  hooks: [onMount().run('flight')],
})
```

Код маршрута получает handle у уже открытой родительской композиции:

```ts
const inspector = startup.host.getRuntimeHandle('flightInspector')
if (!inspector) {
  throw new Error('Startup Composition does not declare flightInspector')
}

await inspector.activate({ props: { rowId, seasonCode } })
```

Переданные поля перекрывают значения из `.withProps(...)` и значения по умолчанию до первого `onMount()`. Остальные поля сохраняют свои привязки, включая реактивные. Дочерняя композиция остаётся в том же дереве runtime, наследует режим данных и получает Store, подключённые через `.withData(...)`.

Если маршрут меняет параметры, дождитесь `deactivate()` и затем вызовите `activate({ props })` с новыми значениями. Повторный вызов без параметров или с теми же значениями возвращает открытый runtime. Передача других параметров в уже активный или открывающийся runtime отклоняется. Передавайте только поля, объявленные через `defineProps`. Этот вариант `activate` применяется к дочерним композициям.

### Запуск вложенных Composition

Независимые вложенные Composition со startup-активацией в одном scope могут монтироваться параллельно. Если одна из них читает output другой, она ждёт готовности источника. Поддеревья, которые используют Store предка, явно переданный Store, подключаемый модуль, Controller или Stream, сохраняют последовательный запуск.

Если обязательная вложенная Composition не смонтировалась, монтирование владельца отклоняется и запущенные дочерние runtime освобождаются. Для необязательной секции укажите `.isolateStartupErrors()` на месте вызова:

```ts
runtimes: {
  orders: composition('orders'),
  dashboard: composition('dashboard').isolateStartupErrors(),
}
```

Если `dashboard` завершится ошибкой, Core очистит её runtime и завершит монтирование остальных секций. Текст ошибки доступен через `host.getRuntimeHandle('dashboard')?.lastError`. Чтобы повторить попытку, вызовите `activate()` у того же handle. Ошибка явного вызова `activate()` возвращается вызывающему коду.

### `activateWhen`: активация по данным

`.activateWhen(выражение)` включает и выключает runtime или scope во время работы, когда меняется значение условия:

```ts
runtimes: {
  details: query('details-query').activateWhen(fromStore('flags.details')),
  panel: scope({
    runtimes: { rows: query('rows-query') },
  }).activateWhen(fromStore('flags.panel')),
}
```

- Аргумент — одно выражение, как значение `.withProps(...)`: `fromData`, `fromStore`, `fromOutput`, `prop` и выражения над ними. `dataView`, `fromFilter` и `metadataOf` не поддерживаются (`composition-activate-when-binding`), литерал даёт warning `composition-activate-when-static`.
- При старте scope элемент не создаётся. Истинное значение активирует runtime или scope, ложное — деактивирует. Частые переключения сходятся к последнему значению; после mount граф согласован с данными.
- Содержимое scope с `activateWhen` стартует, когда условие включило сам scope.
- `.activateOn(...)` и `.activateWhen(...)` на одном элементе — ошибка `composition-activate-when-conflict`.
- `onMount().run(...)` не может запускать runtime с `activateWhen` (`composition-hook-manual-target`) и runtime внутри scope с `activateWhen` (`composition-activate-when-mount-hook`).
- Ручной `activate()`/`deactivate()` handle работает, но следующее изменение данных вернёт состояние условия.

Ошибка перехода публикуется в diagnostics как `endge.composition.activate-when.error`.

## contextSwitch

`contextSwitch` выбирает runtime по фасетам текущей сборки. Все ветки проверяются, в artifact попадает выбранная:

```ts
inspector: contextSwitch({
  default: query('item'),
  cases: [{ when: { tenant: 'variant-b' }, use: query('item-variant-b') }],
}).withProps({
  tenant: facet('tenant'),
  page: contextSwitch({ default: 10, cases: [{ when: { tenant: 'variant-b' }, use: config('inspector.page') }] }),
}),
```

- `default` обязателен; ветки — ссылки одного kind (`composition-context-switch-kind-mismatch`);
- modifiers (`withProps`, `activateOn`, `enabledWhen`, `activateWhen` и другие) пишутся после `contextSwitch(...)`, а не внутри ветки (`composition-context-switch-branch-modifier`);
- выбирается case с наибольшим числом совпавших условий; пересечение cases одинаковой специфичности — `composition-context-switch-ambiguous`;
- в значениях `withProps` работает `contextSwitch` значений и функции `facet`, `config`, `context` — см. [Контекст сборки](/reference/value-expressions#контекст-сборки);
- в `resources` и `withRenderers` ветки `contextSwitch` могут выбирать ресурсы общих модулей `resource('module:export')` ([общие модули](#общие-модули-и-resource)) или точные ссылки на [версии ZIP](#модули-композиции-версии-zip).

### `enabledWhen`: элемент только для фасета

`.enabledWhen(context({...}))` включает runtime или scope в artifact, только если фасеты сборки совпали с условием:

```ts
defineComposition({
  runtimes: {
    item: query('item').withProps({ id: 'item-42' }),
    inspector: component('item-inspector').withProps({ model: fromOutput('item', 'inspector') }),
    handling: component('variant-b-handling')
      .enabledWhen(context({ tenant: 'variant-b' }))
      .withProps({ item: fromOutput('item', 'item') }),
  },
  hooks: [onMount().run('item')],
})
```

- Аргумент — только `context({ фасет: 'документ' })`.
- Условие элемента складывается с условиями scope-предков. Противоречие (`tenant: 'variant-b'` внутри scope `tenant: 'variant-a'`) — warning `composition-enabled-when-never`.
- При несовпадении элемент целиком исключается из artifact: нет host, scope, data и resources исключённого scope, связей графа. Hooks, у которых источник или цель исключены, удаляются.
- Ошибки не зависят от выбранного фасета: исключённые элементы проходят те же проверки.
- Читать runtime с `enabledWhen` (`fromOutput`, `metadataOf`, выражения, `activateWhen`) можно только элементу, чьё условие включает условие источника, иначе `composition-enabled-when-reference`.
- Public `outputs` не могут ссылаться на элемент с `enabledWhen` (`composition-enabled-when-output`): контракт Composition не зависит от фасетов. Для выбора runtime используйте `contextSwitch`.
- Вне сборки (редактор, компиляция без контекста) ничего не исключается и выдаётся info `composition-enabled-when-unbound`.

`enabledWhen` и `activateWhen` сочетаются: сборка решает, есть ли элемент, а данные — активен ли он. Ошибки формы: `composition-enabled-when-shape`, `-empty`, `-entry`, `-duplicate`, `-repeated`; `composition-activate-when-shape`, `-repeated`.

## Режим данных

По умолчанию Composition наследует effective data mode рабочего пространства. Локальный override задаётся статическим корневым полем:

```ts
defineComposition({
  dataMode: 'mock',

  data: {
    telegraphy: store('telegraphy').isolated(),
  },

  runtimes: {
    content: component('telegraphy'),
    request: query('telegraphy-request'),
    nested: composition('telegraphy-details'),
  },
})
```

Допустимые значения:

- `dataMode: 'mock'` принудительно включает mock-mode для Composition и её runtime-поддерева;
- `dataMode: 'live'` принудительно включает live-mode, даже если глобально выбран mock;
- отсутствие `dataMode` наследует ближайшую родительскую Composition, а затем effective Workspace/Configurator mode.

Ближайший Composition override имеет приоритет. Поэтому вложенная Composition может вернуть собственное поддерево в `live` внутри mock-родителя или, наоборот, включить mock только для одной ветки runtime-графа.

Режим не меняет persisted Mock, Query source или Store source. В `mock` режиме Store materialize существующие `value(mock(identity))` при создании runtime, а Query не выполняется вовсе: нет ни transport request, ни inline `mock.data`, outputs остаются пустыми, если ответ не подменяет Simulation. Query-local `mock.enabled` действует только в режиме `live` ([таблица](/reference/query#mock-preview-и-runtime)).

Contextual или injected Store может принадлежать родительской Composition. Такой borrowed Store не переинициализируется локальным `dataMode`, потому что один runtime instance сохраняет state своего provider-а. Если ветке нужен независимый mock-state, объявите Store через `.isolated()`.

### Поставка Mock-данных

Mock-документы загружаются, только если они нужны дереву. Правило одно для bundle и для запуска приложения из рабочего пространства или релиза: достаточно одной Composition, которая работает в `mock` или задаёт `includeMocks: true`.

```ts
defineComposition({
  dataMode: 'live',
  includeMocks: true,
})
```

- Решение принимается для всего дерева сразу, потому что Store может принадлежать другой ветке. Поставляются все Mock-документы, которые читают узлы дерева.
- Если `dataMode` не задан ни у одного предка, учитывается режим рабочего пространства.
- `includeMocks` принимает только `true` или `false`. Значение `false` равно отсутствию поля и не отключает поставку для дерева в режиме `mock`.
- Mock из `previewProps` в bundle не попадает: эти значения нужны только предпросмотру.

Поле `includeMocks` поддерживает Core `2.13.0-dev.92` и новее. Более ранняя версия отклоняет его при компиляции с кодом `composition-source-property-unsupported`. Добавляйте поле в общий workspace после обновления Configurator и всех приложений, которые его загружают. Само правило загрузки действует и без этого поля.

Bundle, собранный без Mock-данных, нельзя переключить в `mock` на ходу: чтение Mock завершится ошибкой. Если такое переключение нужно, задайте `includeMocks: true`.

## Data и resources

```ts
data: {
  application: store('application-data'),
  categories: vocab('item-categories'),
},
resources: {
  tableTheme: style('items-table-theme'),
  common: i18n('application-common-default'),
  schedule: i18n('schedule-default'),
}
```

В `data` доступны `store(identity)` и `vocab(identity)`. `store` задаёт state provider, а `vocab` — декларативную зависимость от внешнего справочника. Значения Vocab загружаются через `Endge.vocabs` и остаются в общем Raph-кеше `vocabs.<collectionSlug>`.

```ts
data: {
  categories: vocab('categories'),
  products: vocab('products').policy({
    strategy: 'cache-first',
    maxAgeMs: 86_400_000,
  }),
  groups: vocab('groups').policy({
    strategy: 'stale-while-revalidate',
    maxAgeMs: 300_000,
    onError: 'use-cache',
  }),
  serviceTypes: vocab('item-service-types').policy({
    strategy: 'network-first',
    onError: 'fail',
  }),
}
```

Без `.policy(...)` используется `cache-first`, `maxAgeMs: null`, `onError: 'fail'`. Полный контракт стратегий, ручных built-in Actions и хранения в Raph описан в разделе [Справочники (Vocab)](/reference/vocab).

В `resources` доступны `style(identity)`, `i18n(identity)`, `operationHistory(options)` и `module(identity, version)`. Имя поля i18n-resource становится публичным alias: документ `schedule-default` доступен компонентам как `schedule`, а его физический identity в SFC не используется.

```vue
<Text>{{ t('schedule:columns.status') }}</Text>
<Text>{{ t('schedule:empty', 'Нет данных') }}</Text>
```

Translation resources накапливаются по lifecycle scope и при входе во вложенную Composition. Compiler запрещает повтор одного полного ключа `alias:key.path` ниже по иерархии: такая коллизия создаёт error diagnostic и Composition не запускается. Одинаковый `key.path` в разных aliases допустим.

Подмена словаря по specific override pattern в этот контракт пока не входит. Она будет отдельным этапом и не должна обходить compiler/linker.

Имя поля Vocab в `data` аналогично становится публичным alias, но SFC читает
его отдельной функцией `vocab()`:

```vue
<Select
  :value="item.category"
  :options="vocab('categories', {
    valuePath: 'code',
    labelPath: 'description',
  })"
/>
```

Composition передаёт дочернему runtime не копию массива и не физическую Vocab
identity, а effective catalog `alias - Raph path`. Catalog наследуется по
lifecycle scopes и вложенным Composition; ближайший Vocab alias перекрывает
одноимённый alias предка. Component host подписывается на использованный path,
поэтому refresh справочника повторно рендерит SFC без обновления component props.

`t()` и `vocab()` не являются частью `defineProps`. Их общий контракт описан в
[Component SFC: функции runtime-контекста](/reference/component-sfc#функции-runtime-контекста).

`store(identity)` по умолчанию contextual: использует explicit binding, затем ближайший Store provider с той же identity, а без provider создаёт локальный fallback. Это позволяет одной Composition работать и внутри startup-графа Workspace, и самостоятельно в preview.

```ts
data: {
  shared: store('schedule'),
  draft: store('schedule').isolated(),
  session: store('user-session').injected(),
  primaryForm: store('item-form').slot('primary'),
}
```

- `.isolated()` всегда создаёт локальный Store instance;
- `.injected()` требует explicit или ancestor provider и не создаёт fallback;
- `.slot(name)` различает несколько providers одной Store identity;
- alias (`shared`) локален для `fromData`, provider matching выполняется по Store identity и slot;
- sibling compositions не заимствуют fallback друг у друга.

Вложенной Composition можно явно передать Store, переименовав alias или выбрав конкретный instance:

```ts
composition('item-board').withData({
  schedule: data('shared'),
})
```

### Общие модули и resource

Подключённый к workspace общий модуль даёт доступ к своим экспортам по стабильной ссылке `module-identity:entity-identity`. Первый сегмент — identity модуля; он не зависит от имени ключа в `resources` и от версии.

```ts
defineComposition({
  resources: {
    // Именованный ресурс для повторного использования в ветке и потомках.
    loadView: resource('slot-ui:resource-load'),
  },
  runtimes: {
    // Прямое назначение рендерера экземпляру компонента.
    table: component('slot-season-table').withRenderers({ Table: resource('slot-ui:compact-table') }),
    wide: component('slot-season-table').withRenderers({
      Table: contextSwitch({ default: 'adapter:default', cases: [{ when: { tenant: 'large' }, use: resource('slot-ui:wide-table') }] }),
    }),
    // Публичная Composition модуля; её внутренние Query, Store и Type доступны ей, но не вам.
    directory: composition('vocabs-service:airport-catalog'),
  },
})
```

- `type('m:X')`, `query('m:x')`, `composition('m:x')`, `component('m:x')`, `store('m:x')` и `field(type('m:X'))` ссылаются на экспортированные документы. Локальные документы с тем же именем остаются отдельными.
- `resource('m:export')` ссылается на экспортированный ресурс: рендерер с контрактом `sfc-renderer:<Tag>` или пресет TimelineChart с контрактом `timeline-preset`. В `withRenderers` тег должен совпадать с контрактом.
- Подключение модуля ничего не активирует. Реализация загружается только в scope, где есть ссылка, и освобождается вместе с ним. Независимые экземпляры получают свои регистрации и CSS.
- Компилятор проверяет все ветки `contextSwitch`, а сборка фасета включает только выбранную.
- Приоритет рендерера: `withRenderers` экземпляра, затем атрибут `renderer` в SFC, затем назначение workspace по умолчанию, затем адаптер.

| Код | Причина |
| --- | --- |
| `module-not-connected` | Модуль не подключён к workspace |
| `module-export-private` | Документ модуля не экспортирован |
| `module-export-missing` | В текущем состоянии модуля нет такого экспорта |
| `module-resource-missing` | Модуль не экспортирует ресурс, в том числе в ветке `contextSwitch` |
| `module-resource-contract` | Контракт ресурса не подходит месту назначения |
| `module-reference-escapes-owner` | Документ модуля ссылается на документ рабочего пространства |
| `module-archived` | Предупреждение: модуль в архиве, используется его последнее состояние |
| `composition-resource-reference` | Аргумент `resource(...)` не имеет вида `module:export` |

[Общие модули в Configurator](/configurator/modules#общие-модули) · [Маршрут агента](/agents/modules)

### Модули композиции (версии ZIP)

`module(identity, version)` подключает точную опубликованную версию. Ключ подключения определяет наследование в дереве композиций и scope. Ближайшее объявление с тем же ключом даёт ветке отдельный экземпляр и заменяет все регистрации предка под этим ключом.

```ts
defineComposition({
  resources: {
    slotUi: contextSwitch({
      default: module('slot-ui-preview', '0.1.0-dev.1'),
      cases: [
        {
          when: { deployment: 'test' },
          use: module('slot-ui-preview', '0.1.0-dev.2'),
        },
      ],
    }),
  },
  runtimes: {
    overview: composition('slot-overview'),
    review: composition('slot-review'),
  },
})
```

Если `slot-review` явно подключает `slotUi: module('slot-ui-preview', '0.1.0-dev.1')`, эта ветка сохраняет `dev.1` при любом значении `deployment`. Удаление подключения возвращает наследование. Редактируйте подключение в **Source** композиции и проверяйте результат в **Runtime Preview**.

Таблица использует зарегистрированный в своём scope рендерер `Table`. Пресет Timeline выбирается по имени из штатных и доступных в выбранном Runtime Preview. Вложенный `scope({ resources: { ... } })` поддерживает тот же синтаксис. В `contextSwitch` укажите `default` и `cases` с точными ссылками на модули. Компилятор проверяет все ветки и записывает в программу пару, выбранную для контекста сборки.

В обычном Preview после смены фасета запустите композицию повторно. Для адресной замены уже активного подключения в хосте используйте `Endge.runtime.modules.replace(scope, key, { identity, version })`. Этот вызов подготавливает новый экземпляр до переключения и оставляет прежний активным при ошибке подготовки. Изменение действует в текущем runtime. Для сохранения новой ссылки отредактируйте Source.

```html
<TimelineChart
  preset="slot-resource-load"
  :data="props.timeline"
  :settings="{ pane: 'resource-load', taskHeight: 20 }"
/>
```

См. [каталог Backend и формат сборки](/configurator/modules#общие-модули).

## Runtime-ноды

Для всех runtime descriptors доступны общие `.activateOn(...)`, `.enabledWhen(...)` и `.activateWhen(...)` с правилами совместимости из [раздела активации](#активация). Таблица перечисляет дополнительные modifiers по kind:

| Конструктор | Назначение | Modifiers этого kind |
| --- | --- | --- |
| `filter(identity)` | Filter runtime | `persist` |
| `query(identity)` | Query runtime | `withProps`, `storeTo`, `cache` |
| `stream(identity)` | Stream runtime | `withProps`, `dispatchTo`, `batch` |
| `component(identity)` | Component SFC runtime | `persist`, `withProps`, `dispatchTo` |
| `composition(identity)` | Вложенная Composition | `withProps`, `withData`, `storeTo` |
| `filterView(runtime)` | Представление Filter runtime из этой же Composition; аргумент — имя runtime, а не identity документа | `fields`, `controls`, `component`, `withProps` |
| `controller(identity)` | Core `1.2.0-dev.15`: code-owned Controller runtime | `withProps`, `withDependencies` |

Controller не поддерживает `.persist(...)` или `.storeTo(...)`: Store/Update/Query связываются через объявленные dependencies. Полные shapes, lifecycle и SDK — [Controllers](/reference/controllers); связанный Store/guarded Update/Query/typed SFC/Composition — [рецепт collection-window](/guides/collection-window#source).

Вложенная Composition принимает значения своего публичного props-контракта через `.withProps(...)`. Соответствие обязательным и объявленным props проверяется после linking с compiled artifact вызываемой Composition.

### FilterView

`filterView(...)` не создаёт состояние, а показывает Filter runtime, объявленный в той же Composition. Поэтому аргумент `filterView` — **имя runtime** (ключ в `runtimes`), а не identity документа Filter. Identity документа передаётся только в `filter(...)`:

```ts
runtimes: {
  // filter('<identity документа Filter>') создаёт runtime с именем filters
  filters: filter('items-filter'),

  // filterView('<имя Filter runtime>') — ключ filters из этого же объекта runtimes
  quickFilters: filterView('filters')
    .fields(['from', 'direction'])
    .controls({
      from: control('Input'),
      direction: control('Select'),
    }),

  filterPanel: filterView('filters')
    .fields(['from', 'direction'])
    .component('items-filter-panel'),
}
```

Ошибки компилятора:

| Код | Причина | Исправление |
| --- | --- | --- |
| `composition-filter-fields-source-missing` | В `runtimes` этой Composition нет runtime с именем из `filterView('…')`. Частая причина — передан identity документа Filter (`filterView('items-filter')`), а runtime назван иначе (`filters: filter('items-filter')`). | Объявите `filter('<identity>')` в той же Composition и передайте в `filterView` его имя. |
| `composition-filter-fields-source-kind` | Runtime с таким именем есть, но это не `filter(...)` (например, `query(...)`). | Укажите имя runtime, созданного `filter(...)`. |
| `composition-filter-view-field-missing`, `composition-filter-view-control-field-missing` | Поля из `.fields([...])` или ключа `.controls({...})` нет в документе Filter. | Используйте ключи `fields` из `defineFilter`. |
| `composition-filter-view-component-missing` | Нет Component SFC из `.component('…')`. | Создайте компонент или исправьте identity. |

Filter из другой Composition через `filterView` не показать: передайте его output через props (`fromOutput('filters', 'request')`) или объявите `filter(...)` в этой Composition.

Типы controls: `Input`, `Textarea`, `Checkbox`, `Select`. Методы `.fields`, `.controls` и `.component` доступны только у `filterView`.

`.controls(...)` настраивает встроенный generator, а `.component(...)` выбирает пользовательский renderer. Эти варианты взаимоисключающие.

Типы полей, варианты и presentation metadata объявляются в самом Filter:
[Filter](/reference/filter). FilterView только выбирает поля, labels и controls.

Filter state меняется через Actions, а не через commands. Runtime host предоставляет
четыре стандартных Action handles:

```ts
await filter.action('set').run({ key: 'search', value: 'SU' })
await filter.action('patch').run({ search: 'SU', direction: 'outgoing' })
await filter.action('reset').run()
await filter.action('clear').run()
```

`set` и `patch` валидируют значения по compiled Filter fields. `reset` возвращает
defaults, `clear` создаёт пустой state. После изменения Filter публикует Events
`state:change` и, только для действительно изменившихся outputs, `output:change`.

## Persistence runtime-состояния

`.persist({ key })` включает сохранение состояния конкретной runtime-ноды через эффективное хранилище настроек пользователя. Соседние runtime-ноды объявляют собственные ключи.

```ts
defineComposition({
  runtimes: {
    filters: filter('schedule')
      .persist({ key: 'schedule-sandbox-filter' }),

    filterPanel: filterView('filters')
      .fields(['search', 'season', 'categories']),

    table: component('schedule-sandbox')
      .persist({ key: 'schedule-sandbox-table' }),
  },
})
```

В текущем контракте `.persist(...)` поддерживают только `filter(...)` и `component(...)`. У `filterView(...)` собственного persisted state нет: несколько FilterView читают и изменяют один Filter runtime, поэтому persistence задаётся на исходном `filter(...)`.

Внутри `component(...)` поддерживающие сохранение вложенные `Table` и `TimelineChart` получают scope этой ноды и используют собственные записи. Для нескольких графиков задавайте стабильные `ref` или `key`. Сохранение меток и проверка фасетов описаны в [документации TimelineChart](/domain/components/timeline-overlays#personal-markers).

### Filter

Filter сохраняет значения своих полей и восстанавливает их при следующем mount в том же runtime-контексте:

```ts
runtimes: {
  filter: filter('schedule')
    .persist({ key: 'schedule-published-filter' }),

  searchFilter: filterView('filter').fields(['search']),
  seasonFilter: filterView('filter').fields(['season']),
  filterPanel: filterView('filter').fields([
    'from',
    'to',
    'categories',
  ]),
}
```

Все три FilterView используют восстановленное состояние одного Filter. Открытое или закрытое состояние визуальной панели к Filter state не относится и таким `persist` не сохраняется.

### Component и Table

Для Component modifier предоставляет renderer-у state controller. Renderer сохраняет собственные секции состояния; например, Table хранит сортировку, pagination, порядок, видимость, закрепление и размеры колонок.

```ts
runtimes: {
  table: component('schedule-published')
    .persist({ key: 'schedule-published-table' }),
}
```

В source самого Component SFC каждому сохраняемому экземпляру Table нужен стабильный `id`:

```vue
<Table
  id="schedule-published"
  :rows="rows"
>
  <!-- columns -->
</Table>
```

Без стабильного `id` Component runtime может иметь state controller, но renderer не сможет надёжно связать сохранённые секции с новым экземпляром Table после перезагрузки. Полный список табличных секций и правила authored defaults описаны в разделе [Состояние таблицы](/sfc-tables/state).

### Ключи и область хранения

Ключ должен быть непустым и стабильным. Durable address дополнительно включает
текущие Workspace, упорядоченную map выбранных документов фасетов и пользователя,
поэтому одинаковый ключ в разных runtime-контекстах не смешивает состояние.

Для независимого состояния используйте разные ключи:

```ts
// Sandbox и Published восстанавливаются независимо.
filter('schedule').persist({ key: 'schedule-sandbox-filter' })
filter('schedule').persist({ key: 'schedule-published-filter' })
```

Одинаковый ключ используйте только намеренно, когда два поочерёдно монтируемых runtime должны разделять одно состояние:

```ts
// Обе страницы используют общие значения Filter.
filter('schedule').persist({ key: 'schedule-filter' })
```

Повтор одного `persist` key у разных runtime-нод внутри одной Composition является compiler error.

Persistence хранит только runtime-owned state. Он не сохраняет rows, Query outputs, Store data, изменения доменных документов или Component SFC source. Такие данные должны записываться через соответствующие Store/Update/Query/backend-контракты.

## Публичные props Composition

Composition использует тот же author-facing vocabulary, что Query и Component: объявляет контракт через `props: defineProps({...})`, читает значения через `prop(path)`, а caller передаёт их через `.withProps({...})`.

```ts
defineComposition({
  props: defineProps({
    requirements: field('Object'),
  }),

  runtimes: {
    attributes: query('attributes-item-select').withProps({
      names: prop('requirements.incoming.attributes'),
    }),
  },
})
```

Caller может передать literal, обычный Composition binding или namespace compiled metadata компонента:

```ts
defineComposition({
  runtimes: {
    requests: composition('orders-default').withProps({
      requirements: metadataOf('table'),
    }),
    table: component('orders-table'),
  },
})
```

`metadataOf(runtime)` разрешает документ через runtime alias и читает весь `ProgramArtifact.metadata.self`. `metadataOf(runtime, namespace)` сохраняет старый точный контракт и возвращает `ProgramArtifact.metadata.self[namespace]`. Source SFC и renderer state во время выполнения не анализируются. При самостоятельном запуске те же значения передаются как `{ props }` в `Endge.runtime.composition.mount(...)`.

Обе формы доступны внутри ValueExpression, поэтому metadata можно передать целиком, выбрать namespace или собрать объект вручную:

```ts
requirements: metadataOf('table')

requirements: metadataOf(
  'table',
  'orders.query',
)

requirements: {
  list: metadataOf(
    'table',
    'orders.list',
  ),
  summary: metadataOf(
    'table',
    'orders.summary',
  ),
}
```

Одноаргументная форма не извлекает автоматически единственный namespace. Если `metadata.self` имеет вид `{ 'orders.query': value }`, результат сохранит эту обёртку.

## Preview props

`previewProps: definePreviewProps({...})` задаёт fixtures для самостоятельного запуска Composition из Runtime Preview. Ключи соответствуют публичному контракту `props`, а значения можно записать прямо в source:

```ts
defineComposition({
  props: defineProps({
    requirements: field('OrderQueryRequirements'),
    region: field('String'),
  }),

  previewProps: definePreviewProps({
    requirements: {
      statuses: ['new', 'in-progress'],
      fields: ['id', 'number', 'status'],
      minimumPriority: 1,
    },
    region: 'north',
  }),

  runtimes: {},
})
```

Большой или переиспользуемый fixture можно вынести в [Mock data](/reference/mock):

```ts
previewProps: definePreviewProps({
  requirements: mock('order-query-requirements'),
  region: 'north',
}),
```

`mock(identity)` относится к одному prop, поэтому inline values и несколько Mock-документов можно смешивать в одном `definePreviewProps`. Содержимое Mock должно соответствовать типу именно этого prop, а не быть объектом всех preview props.

Compiler проверяет имена props, индексирует RMock dependency и сверяет inline fixtures с доступным RType artifact. Проблемы preview остаются warnings: они видимы в Problems и Runtime Preview, но не делают production Composition неисполняемой.

`definePreviewProps` не задаёт runtime defaults. Значения применяются только Configurator preview launcher-ом:

```text
definePreviewProps - ProgramArtifact.previewProps - Runtime Preview - mount({ props })
```

Обычный `Endge.runtime.composition.mount()`, `Endge.runtime.mountStartup()` и вложенная `composition(...).withProps(...)` не читают preview fixtures автоматически.

## Передача props runtime-нодам

`.withProps({...})` доступен для Query, Stream, Component, вложенной Composition, FilterView и Controller (Core `1.2.0-dev.15`). Filter этот modifier не принимает. В нём можно использовать литералы, специальные readers Composition и весь [API ValueExpression](/reference/value-expressions):

```ts
query('search').withProps({
  filterOutputs: fromOutput('filters'),
  ids: fromOutput('filters', 'request')
    .getOr('rows', [])
    .where(match({ active: true }))
    .map(get('id')),
  rows: fromData('application.rows'),
  locale: fromStore('preferences.locale'),
  columns: metadata('component-sfc', 'items-table')
    .getOr('columns', []),
  model: fromFilter('filters').fields(['from', 'to']),
})
```

Если значение Component проходит через DataView, его runtime path уже не
совпадает с owner path пользовательской Raph Meta. `.metaFrom(...)` явно
сохраняет provenance без добавления служебных полей в props:

```ts
table: component('schedule-sandbox').withProps({
  rows: fromData('schedule.sandboxItems')
    .dataView('schedule-local-filter', {
      search: fromOutput('filter', 'search'),
    })
    .metaFrom('schedule.sandboxItems', {
      key: 'id',
      fields: {
        category: 'category',
      },
    }),
})
```

`key` задаёт identity field исходной коллекции, а `fields` — отображение путей
видимой строки на пути owner data. Для прямого `fromData(...)` `.metaFrom(...)`
обычно не требуется: binding path уже является provenance.

| Reader | Что читает |
| --- | --- |
| `fromOutput(runtime)` | Объект всех outputs другой runtime-ноды: `{ [outputName]: value }` |
| `fromOutput(runtime, output)` | Явно выбранный именованный output другой runtime-ноды |
| `fromData('alias.path')` | Путь внутри объявленного `data` alias |
| `fromStore(key)` | Значение общего Store по ключу |
| `fromFilter(runtime).fields([...])` | Типизированный срез полей Filter runtime |
| `metadata(entityType, identity)` | Скомпилированные metadata документа |
| `prop(path)` | Значение публичного prop текущей Composition |
| `metadataOf(runtime)` | Весь `ProgramArtifact.metadata.self` документа, указанного runtime alias-ом |
| `metadataOf(runtime, namespace)` | Один namespace из `ProgramArtifact.metadata.self` |

Зависимости между `.withProps` компилируются в граф. Циклическая связь runtime-нод считается ошибкой.

Форма `fromOutput('filters')` собирает все outputs runtime-ноды в один объект. Compiler фиксирует их публичные имена в ProgramArtifact, а runtime реактивно пересчитывает объект при изменении любого output. Количество outputs не меняет форму результата: один output `request` также возвращается как `{ request: value }`, а отсутствие outputs даёт `{}`.

Выбрать один output или собрать объект вручную по-прежнему можно явно. Пустая строка не является именем output:

```ts
// Автоматическая сборка:
// { incoming: value, outgoing: value }
filter: fromOutput('filters')

// Один output без внешней обёртки.
active: fromOutput('filters', 'active')

// Ручная сборка с собственными именами и структурой.
filter: {
  active: fromOutput('filters', 'active'),
  archived: fromOutput('filters', 'archived'),
}
```

## Публикация в Store

Query и вложенная Composition могут публиковать outputs в объявленный Store:

```ts
query('items-query').storeTo(data('application'), {
  'raw.items': output('raw'),
  rows: output('rows'),
})
```

Ключ объекта — путь назначения в Store, `output(name)` — output исходной runtime-ноды. Query сам не выбирает место хранения результата: этот контракт принадлежит Composition.

## Кэш ответа Query

Core `2.9.0-dev.88`. Модификатор `.cache(...)` включает для конкретной Query-ноды кэш HTTP-ответа REST GET с условной проверкой по `ETag`. Политику выбирает место запуска, а тот же Query в другой Composition без `.cache(...)` выполняется как раньше.

```ts
defineComposition({
  data: {
    directory: store('slot-directory').isolated(),
  },
  runtimes: {
    vocabs: query('slot-vocabs')
      .cache({
        storage: 'indexeddb',
        strategy: 'network-first',
      })
      .storeTo(data('directory'), {
        stations: output('stations'),
        jurisdictionRules: output('jurisdictionRules'),
      }),
  },
  hooks: [onMount().run('vocabs')],
})
```

| Поле | Значения | Назначение |
| --- | --- | --- |
| `storage` | `'indexeddb'`, `'memory'` | Обязательно. IndexedDB переживает перезагрузку; при ошибке IndexedDB или квоты снимок хранится в памяти Runtime |
| `strategy` | `'network-first'` | По умолчанию. Каждый запуск делает GET; при наличии снимка — с `If-None-Match` |

Что происходит при запуске:

- **200** — outputs строятся из ответа; JSON-тело и серверный `ETag` сохраняются одной записью. Ответ без `ETag`, с `Cache-Control: no-store` или с телом, непригодным для JSON-хранения, не сохраняется, и следующий запуск делает обычный GET.
- **304** — тело ответа пустое, поэтому outputs заново получают сохранённое тело через обычный pipeline Query; `.storeTo(...)` публикует их как при 200. После перезагрузки новая Composition получает все outputs из снимка. Если подходящего снимка нет, Runtime один раз повторяет обычный GET.
- **401/403** — снимок удаляется и не восстанавливается; Query завершается ошибкой.
- **Сетевая ошибка или невалидный ответ** не затирают снимок, но в первой версии показываются как ошибка Query: автоматического offline fallback нет.

Кэш принадлежит Endge Runtime (`Endge.runtime.query.responseCache`). Ключ строится по фактическому GET после разрешения адреса, параметров и auth: URL с параметрами, заголовки запроса, effective locale, workspace, фасеты, пользователь и подтверждённый auth-профиль/субъект. Токены и cookies в ключ и запись не попадают. Имя Store, alias runtime-ноды и список outputs на ключ не влияют: один GET с двумя outputs хранит одну запись, разные параметры — разные записи. Запись ограничена 500 снимками и 50 MiB в IndexedDB (10 MiB на ответ) и удаляется, если сервер не подтверждал её 7 дней.

Compiler проверяет kind runtime-ноды, повтор модификатора, неизвестные поля и значения (`composition-cache-*`), а при линковке — что Query является REST GET (`composition-cache-query-kind`, `composition-cache-query-method`). Если метод вычисляется выражением, выдаётся info, а Runtime проверяет фактический метод до обращения к кэшу. Mock Query, режим данных `mock` и `mockRequest` Simulation выполняются по прежнему пути без кэша.

Для cross-origin API сервер должен разрешить заголовок `If-None-Match` (`Access-Control-Allow-Headers`) и отдать `ETag` через `Access-Control-Expose-Headers`.

## Hooks

`hooks` описывает control dependencies: когда именно нужно выполнить Query. Передача значений через `.withProps(...)` относится к data dependencies и не запускает Query сама по себе.

### Поддерживаемые hooks

```ts
hooks: [
  onMount().run('request'),
  onChange('filters.request').run('request'),
  onChange('filters.request').debounce(300).run('request'),
  onChange(prop('filter.active')).debounce(200).run('activeOrders'),
  onChange(fromData('settings.selection.seasonId')).run('seasonOrders'),
  onSuccess('request').run('requestDetails'),
]
```

| Hook | Когда срабатывает | Что можно запускать |
| --- | --- | --- |
| `onMount().run(query)` | Один раз после монтирования runtime-графа | Query текущей Composition |
| `onChange('runtime.output').run(query)` | При обновлении named output runtime-ноды | Query текущей Composition |
| `onChange(prop('path')).run(query)` | При обновлении public prop или его вложенного пути | Query текущей Composition |
| `onChange(fromData('alias.path')).run(query)` | После изменения значения поля Store из `data` этой Composition | Query текущей Composition |
| `onSuccess(query).run(query)` | После успешного завершения исходной Query | Query текущей Composition |
| `onEvent(alias, event).applyUpdate(...)` | Публичное событие Component SFC | Store и Update |
| `onEvent(alias, event).executeAction(...)` | Публичное событие Component SFC | Action |
| `onEvent(alias, event).mutate(...)` | Публичное событие Component SFC | Writable Store data |
| `onEvent(alias, event).command(controllerAlias, command, input?)` | Публичное событие Component SFC; Core `1.2.0-dev.15` | Объявленная command Controller runtime этой Composition |

Цель `.run(...)` всегда должна быть Query текущей Composition. Нельзя направить этот terminal на Controller, Filter, Stream, Component, FilterView, scope или вложенную Composition. Для Controller используется отдельный event terminal `.command(...)`, не `.run(...)`.

`onChange('runtime.output')` может наблюдать output Filter, Query, вложенной Composition или Controller, если этот output существует в compiled contract. `onChange(prop('path'))` наблюдает public prop текущей Composition, объявленный через `defineProps`. `onChange(fromData('alias.path'))` принимает один статический путь к полю Store. Произвольные выражения и `fromStore(...)` в hook не поддерживаются:

```ts
// Поддерживается.
onChange('filters.request').run('request')
onChange(prop('filter.active')).run('activeOrders')
onChange(fromData('settings.selection.seasonId')).run('seasonOrders')

// Не поддерживается.
onChange(fromOutput('filters', 'request')).run('request')
onChange(fromData('settings')).run('seasonOrders')
onChange(fromStore('settings.selection.seasonId')).run('seasonOrders')
```

### Debounce и повторные изменения

`.debounce(ms)` доступен только для `onChange` и принимает целое значение от `0` до `60000`:

```ts
onChange('filters.request')
  .debounce(300)
  .run('request')
```

Если `.debounce(...)` не указан, runtime неявно использует `200` мс. Пользователь может изменить задержку или указать `0`, чтобы запускать Query без задержки.

Для источника `fromData(...)` runtime сравнивает значение поля структурно до применения debounce. Замена родительского объекта эквивалентным значением выбранного поля и изменения соседних полей сами по себе не запускают Query. Начальное значение становится исходным для сравнения. Добавьте `onMount()`, если нужен первый запрос при открытии Composition.

Если новый запуск той же Query начинается до завершения предыдущего, `QueryRuntimeHost` применяет latest-wins: отменяет предыдущий transport через `AbortController` и сохраняет результат только актуального запуска. Это встроенное поведение Query runtime, а не отдельный hook modifier; управлять этой политикой через `hooks` сейчас нельзя.

### Запрос по полю Store

Начиная с Core `2.7.0-dev.85`, источником `onChange` может быть поле Store.
`settings` ниже — alias Store из `data`. Store должен объявить корневое поле
`selection`, а Query `orders-by-season` — вход `seasonId` и выход `items`.

```ts
defineComposition({
  data: { settings: store('order-settings') },
  runtimes: {
    seasonOrders: query('orders-by-season')
      .withProps({ seasonId: fromData('settings.selection.seasonId') })
      .storeTo(data('settings'), { orders: output('items') }),
  },
  hooks: [
    onMount().run('seasonOrders'),
    onChange(fromData('settings.selection.seasonId')).run('seasonOrders'),
  ],
})
```

`.withProps(...)` и hook указывают на одно поле, чтобы очередной запрос получил
актуальный параметр. Поле можно менять любым штатным способом, включая Store
Update. Composition снимает подписку и отменяет ожидающий debounce при
деактивации Query или размонтировании. Выделите для результата отдельное
writable-поле `orders`. Compiler отклоняет видимые в этой Composition циклы,
когда `.storeTo(...)` приводит к повторному запуску Query через тот же Store path.
Если нужен refresh после конкретной операции даже при прежнем значении поля,
используйте `onSuccess` или последовательность в [Action](/reference/action).

Диагностика compiler указывает на форму пути (`composition-hook-data-path`),
alias Store (`composition-hook-data-store`), необъявленное корневое поле
(`composition-hook-data-field-missing`) или цикл (`composition-binding-cycle`).

### Public props вложенной Composition

Caller реактивно передаёт Filter output во вложенную Composition:

```ts
requests: composition('orders-query-general')
  .withProps({
    filter: {
      active: fromOutput('filters', 'active'),
      archived: fromOutput('filters', 'archived'),
    },
  })
```

Внутри `orders-query-general` значение `prop('filter.active')` обновляется автоматически. Для повторного выполнения запроса child Composition явно объявляет control dependency:

```ts
defineComposition({
  props: defineProps({
    filter: field('Object'),
  }),

  runtimes: {
    activeOrders: query('orders-filter-active')
      .withProps({
        filter: prop('filter.active'),
      }),

    archivedOrders: query('orders-filter-archived')
      .withProps({
        filter: prop('filter.archived'),
      }),
  },

  hooks: [
    onMount().run('activeOrders'),
    onMount().run('archivedOrders'),

    onChange(prop('filter.active'))
      .debounce(200)
      .run('activeOrders'),

    onChange(prop('filter.archived'))
      .debounce(200)
      .run('archivedOrders'),
  ],
})
```

Изменение `active` запускает только ветку активных записей, а изменение
`archived` — только архивную ветку. Вложенная Composition не перезапускается и
не монтируется заново: остаются прежние runtime instances, Store bindings и
lifecycle.

### Последовательность и параллельность

Hooks одного готового уровня выполняются параллельно. Порядок строк в `hooks` не задаёт последовательность. Последовательность появляется только из явно объявленной зависимости.

```ts
hooks: [
  // Оба root-запроса стартуют параллельно.
  onMount().run('activeOrders'),
  onMount().run('archivedOrders'),

  // После activeOrders оба targets стартуют параллельно.
  onSuccess('activeOrders').run('activeDetails'),
  onSuccess('activeOrders').run('activeSummary'),

  // Эта ветка не зависит от active и стартует после archivedOrders.
  onSuccess('archivedOrders').run('archivedDetails'),
  onSuccess('archivedOrders').run('archivedSummary'),
]
```

Исполняемый граф для этого примера имеет два независимых branches:

```text
activeOrders   ──success──> [activeDetails || activeSummary]
archivedOrders ──success──> [archivedDetails || archivedSummary]
```

Если `activeOrders` завершится раньше, два его target начнутся раньше target
архивной ветки. Если обе root Query завершатся одновременно, все четыре
дочерние Query смогут выполняться одновременно.

Чтобы получить строгую последовательность, следующий hook должен зависеть от предыдущей Query, а не от общего parent:

```ts
hooks: [
  onMount().run('activeOrders'),
  onSuccess('activeOrders').run('activeDetails'),
  onSuccess('activeDetails').run('activeSummary'),
]
```

При initial mount Composition ожидает завершения всей цепочки, начатой через `onMount` и продолженной через `onSuccess`. При последующих запусках, например через `onChange`, success-chain выполняется реактивно без повторного mount Composition.

Ошибка исходной Query не запускает её `onSuccess` targets. Hooks `onError`, `onFinally`, `onUnmount` и условный `.run(...)` текущим контрактом не поддерживаются.

Props дочерней Query разрешаются непосредственно перед её запуском. Поэтому результат parent Query можно преобразовать через ValueExpression и передать в дочерний request:

```ts
runtimes: {
  activeOrders: query('orders-filter-active'),

  activeDetails: query('orders-details').withProps({
    orderIds: fromOutput('activeOrders', 'raw')
      .map(get('id'))
      .compact()
      .uniq(),
  }),
},

hooks: [
  onMount().run('activeOrders'),
  onSuccess('activeOrders').run('activeDetails'),
]
```

Здесь data dependency задаётся через `fromOutput(...)`, а control dependency — через `onSuccess(...)`. Это разные части одного compiled runtime graph: binding передаёт значение, hook определяет момент запуска.

### Что происходит неявно

| Поведение | Нужен hook | Может ли пользователь управлять |
| --- | --- | --- |
| Передача нового значения через `fromOutput`, `fromData`, `fromStore`, `fromFilter` или `prop` | Нет | Выбирает binding и путь в `.withProps(...)` |
| Первый запуск Query | Да, `onMount` | Да: можно не объявлять hook или выбрать нужные root Query |
| Повторный запуск после изменения output, prop или поля Store | Да, `onChange` | Да: выбирает источник, target и debounce |
| Запуск зависимой Query после успеха | Да, `onSuccess` | Да: явно строит success-chain |
| Структурное сравнение поля Store | Нет, применяется автоматически для `onChange(fromData(...))` | Нет |
| Debounce `200` мс без `.debounce(...)` | Нет, применяется автоматически | Да: `.debounce(0..60000)` |
| Latest-wins и отмена предыдущего запроса | Нет, поведение Query runtime | Нет через hooks |
| Реактивная публикация output через `.storeTo(...)` | Нет | Да: пользователь явно задаёт mapping публикации |
| Перезапуск всей вложенной Composition при изменении prop | Не происходит | Пользователь управляет отдельными Query через `onChange(prop(...))` |

Compiler запрещает циклы, созданные bindings, `onChange` и `onSuccess`. Эти проверки выполняются автоматически и не отключаются source-настройкой.

## Scopes

Scope группирует Vocab data, resources, runtime-ноды и вложенные scopes, а также задаёт собственную активацию:

```ts
runtimes: {
  pages: scope({
    data: {
      pageTypes: vocab('page-types').policy({
        strategy: 'cache-first',
        maxAgeMs: 300_000,
      }),
    },
    resources: {
      theme: style('application-page-theme'),
    },
    runtimes: {
      content: composition('application-page'),
    },
  }).activateOn(manual()),
}
```

Vocab-зависимости scope начинают разрешаться параллельно при его активации и до создания его runtime-нод. Поэтому `manual()` scope не загружает свои справочники заранее. Root `data` принадлежит implicit `scope_default`.

Корневые data aliases доступны дочерним scopes. Alias scope доступен только этому scope и его потомкам; shadowing inherited alias запрещён. Сейчас Store объявляется только в корневом `data`, а вложенный `scope.data` предназначен для Vocab.

Деактивация scope не очищает общий Raph-кеш: для этого существует явная операция `built-in-vocabs-invalidate`.

Публичный handle scope можно экспортировать через `output().fromScope(path)`.

## Outputs

```ts
outputs: {
  rows: output().fromRuntime('request').select('rows'),
  table: output().fromRuntime('table'),
  pages: output().fromScope('pages'),
}
```

- `.fromRuntime(name)` экспортирует runtime handle;
- `.select(output)` выбирает конкретный output runtime-ноды;
- `.fromScope(path)` экспортирует управляемый scope handle.

## Границы ответственности

Composition отвечает за runtime-граф, активацию, реактивные connections и публикацию данных. Она не описывает DOM, Canvas, layout или визуальные теги. Представление остаётся ответственностью [Component SFC](/reference/component-sfc), а преобразование данных — [DataView](/reference/data-view), [Computation](/reference/computation) и [общих функциональных выражений](/reference/value-expressions).

## События Component SFC

Помимо Query-hooks, Composition поддерживает `onEvent(alias, event)` с `.applyUpdate`, `.executeAction`, `.mutate` и, в Core `1.2.0-dev.15`, `.command(controllerAlias, command, input?)`. Источник остаётся Component runtime; Controller является целью command. Compiler проверяет объявленные имена и wiring, а фактические command values проверяет Controller runtime; общая статическая assignability произвольных expressions не заявляется. Полный синтаксис, event input mapping, ownership и пример — [Component event hooks](/reference/composition-events).
