---
description: "Сценарий для ИИ-агента через Endge MCP: прочитать, создать или изменить TimelineChart и TimelineGroup в Component SFC, сохранить привязки и проверить результат."
---

# Timeline в рабочем пространстве через MCP

`TimelineChart` и `TimelineGroup` — встроенные теги Component SFC. В документном API оба сохраняются в коллекции `components`, поле формата — `modelVersion: 1`. Тег в корне `<template>` определяет специализированную форму в Configurator. В составе другой вёрстки теги обрабатываются тем же runtime.

## Найти контракт и исходник

1. Через `resources/read` откройте под `AGENT_DOCS_URL` стенда этот маршрут (`agents/timeline.md`), [рецепты балок](/domain/components/timeline-recipes) (`domain/components/timeline-recipes.md`) [настройки и пресеты](/domain/components/timeline-settings) (`domain/components/timeline-settings.md`) и [тултипы, метки, контекст выражений](/domain/components/timeline-overlays) (`domain/components/timeline-overlays.md`). Начните с [цельного примера](/domain/components/timeline-example) (`domain/components/timeline-example.md`), если нужно собрать несколько функций в одном SFC. Для событий и формата данных используйте [TimelineChart](/domain/components/timeline-chart), для синхронизации графиков — [TimelineGroup](/domain/components/timeline-group). Шаблон URI описан в [MCP-документации](./mcp#документация-как-ресурсы).
2. Определите workspace через `endge_status` и `endge_list_workspaces`. У PAT workspace зафиксирован токеном, для JWT передайте workspace в запросе. Через `endge_list_documents` найдите `components` и связанный документ `compositions`. Прочитайте их через `endge_get_document`. Сверьте `source`, `modelVersion` компонента и текущую `revision`. Перед изменением исходника проверьте владельца данных и доступный runtime.
3. Выберите конструкцию по задаче. Отдельный график — `<TimelineChart>`. Несколько панелей с общими панорамированием и зумом — один `<TimelineGroup sync="time" splitter>` с прямыми детьми `<TimelineChart>`. Для нескольких однотипных графиков добавьте `for="item in props.resources"` и `:key="item.id"` на дочерний тег. Для произвольной вёрстки вложите Timeline-теги в нужную часть шаблона.

## Создать или изменить

Пример аргументов `tools/call` для отдельного графика. Пример использует PAT с правом записи. При JWT укажите ещё `workspace` в `arguments`.

```json
{
  "name": "endge_create_document",
  "arguments": {
    "collection": "components",
    "document": {
      "identity": "example-timeline",
      "displayName": "Шкала загрузки",
      "modelVersion": 1,
      "source": "<script setup lang=\"ts\">\nconst props = defineProps<{ timeline: unknown }>()\ndefinePreviewProps({ timeline: { groups: [{ id: 'r1', title: 'Ресурс 1' }], tasks: [{ id: 't1', groupId: 'r1', startTime: 1794988800000, endTime: 1794992400000 }] } })\n</script>\n<template>\n  <TimelineChart ref=\"chart\" :data=\"props.timeline\" :columns=\"[{ id: 'title', field: 'title', title: 'Ресурс' }]\" :height=\"260\" />\n</template>\n"
    }
  }
}
```

Для правки используйте `endge_update_document` с аргументами `collection: "components"`, `identity` и актуальной `revision`. Передайте новый текст и версию формата в объекте `changes: { source, modelVersion: 1 }`. При `revision_conflict` перечитайте документ и повторно примените точечную правку к новой ревизии. Форму аргументов сверяйте со схемой `tools/list` на текущем сервере.

При изменении колонки или опции сохраняйте остальные привязки и блоки SFC. Если график использует `:options="props.options"` или `:data="props.timeline"`, найдите место, откуда Composition передаёт значение. Для списка панелей проверьте структуру данных и уникальность `:key`. Для выбора задачи или загрузки по диапазону опубликуйте `taskSelected` или `rangeChanged` через типизированный `definePorts` и подключите этот публичный Event в Composition.

## Подключить график с локальным рецептом

Создавайте зависимости до потребителей. Например, в учебном workspace
существуют Type `TimelineData` с полями `groups` и `tasks`, Store
`schedule-data` с полем `timeline` этого типа и I18n Bundle `schedule-texts`.
В Bundle задан ключ `columns.resource` для нужных локалей. Сначала найдите
подходящие существующие документы. Затем сохраните SFC как компонент
`schedule-chart` с `modelVersion: 1`:

```vue
<script setup lang="ts">
const props = defineProps<{ timeline: TimelineData }>()
</script>

<template>
  <TimelineChart
    ref="chart"
    :data="props.timeline"
    :options="{ timeScale: { enabled: true }, tasks: { height: 24 } }"
  >
    <Column key="resource" field="title" :title="t('schedule:columns.resource')" />
    <TimelineTaskRecipe
      id="maintenance"
      kind="maintenance"
      :recipe='{ "layout": { "id": "body", "type": "rect", "fill": "#64748b" } }'
    />
  </TimelineChart>
</template>
```

Подключите график в целевой Composition через `endge_update_document`
(`collection: "compositions"`, `changes: { source, sourceVersion: 1 }`).
Добавьте объявления в соответствующие блоки существующего Source:

```ts
defineComposition({
  data: {
    // Строки и интервалы расписания.
    scheduleData: store('schedule-data'),
  },

  resources: {
    schedule: i18n('schedule-texts'),
  },

  runtimes: {
    chart: component('schedule-chart').withProps({
      timeline: fromData('scheduleData.timeline'),
    }),
  },
})
```

Сверьте `kind` с фактическими задачами. Для дополнительного условия,
разбиения или фигуры используйте [синтаксис рецептов](/domain/components/timeline-recipes).
Для использования готового пресета сверьте имя, версию модуля и параметры
провайдера. Для создания переиспользуемого пресета следуйте
[контракту архива](/domain/components/timeline-settings#подключение-и-авторинг-пресета).
Запись SFC и Composition и публикация версии модуля выполняются отдельно.

## Настроить дерево строк и рецепты

1. Прочитайте [контракт группировки строк](/domain/components/timeline-settings#row-grouping) и [порядок выбора рецептов](/domain/components/timeline-recipes#recipe-targets). Сверьте версию Configurator и Vue-хоста целевого стенда.
2. Если `groups` уже содержит связи `parentId`, используйте `:grouping="{ mode: 'data' }"`. Чтобы собрать дерево из строк, задайте `mode: 'levels'` и упорядоченный массив `levels`. Каждый уровень содержит `field` с путём к полю или `expression` со строкой SFC-выражения. В выражении доступны `$group` и привязки компонента.
3. Укажите `target="task"` для обычной балки, `target="summary"` для интервала на свёрнутой строке и `target="background"` для фона. `kind` и `:when` уточняют совпадение внутри категории. В условии и привязках рецепта доступны `$task` и `$group`.
4. Сводные интервалы передавайте в `data.tasks` с `groupId` родителя и `showWhenGroup: 'collapsed'`. В режиме уровней ID вычисляемого родителя равен `'endge:group:' + JSON.stringify(path)`, где `path` — массив ключей от первого уровня до нужного родителя. Расчётом сводных интервалов владеет поставщик данных.

Минимальный SFC для локального Preview с тремя категориями:

```vue
<script setup lang="ts">
const props = defineProps<{ timeline: unknown }>()
definePreviewProps({
  timeline: {
    groups: [
      { id: 'r1', title: 'Стойка 1', terminal: 'A' },
      { id: 'r2', title: 'Стойка 2', terminal: 'A' },
    ],
    tasks: [
      { id: 'work', groupId: 'r1', startTime: 1794988800000, endTime: 1794990600000 },
      {
        id: 'summary-a',
        groupId: 'endge:group:["A"]',
        kind: 'occupancy',
        showWhenGroup: 'collapsed',
        startTime: 1794988800000,
        endTime: 1794992400000,
      },
    ],
    backgrounds: [
      { id: 'closed', groupId: 'r2', kind: 'closure', startTime: 1794990600000, endTime: 1794994200000 },
    ],
  },
})
</script>

<template>
  <TimelineChart
    :data="props.timeline"
    :grouping="{ mode: 'levels', levels: [{ field: 'terminal' }] }"
    :options="{ ungroupedPanel: { enabled: false } }"
  >
    <Column key="resource" field="title" title="Ресурс" />
    <TimelineTaskRecipe target="task" id="work" :recipe='{"layout":{"id":"body","type":"rect","fill":"#1d4ed8"}}' />
    <TimelineTaskRecipe target="summary" id="occupancy" kind="occupancy" :recipe='{"layout":{"id":"body","type":"rect","fill":"#b45309"}}' />
    <TimelineTaskRecipe target="background" id="closure" kind="closure" :recipe='{"layout":{"id":"body","type":"rect","fill":"#cbd5e1"}}' />
  </TimelineChart>
</template>
```

В Visual откройте **Группировка строк** и проверьте дерево в правом Preview. Секции **Обычные балки**, **Фоновые интервалы** и **Сводные балки** идут отдельно после **Колонки**. При сворачивании терминала проверьте сводную балку. При раскрытии проверьте дочерние строки, обычную балку и фоновый интервал. Если менялись ячейки или жесты, проверьте их по [настройкам оформления](/domain/components/timeline-settings#appearance).

## Разместить элементы внутри балки

1. Откройте [контракт компоновки](/domain/components/timeline-recipes#child-layout). В поле `:recipe` или рецепте декларативного пресета задайте `flow` на родительском прямоугольнике. У дочерних фигур укажите `position.blockId` этого прямоугольника и `position.mode: "flow"`. Сохраните `x` и `y` для свободного положения.
2. Проверьте уникальность ID, порядок в `elements` и ссылки на родителей. При удалении прямоугольника обновите ссылки или удалите его дочерние фигуры. При изменении только компоновки сохраните существующие временные и вычисляемые привязки.
3. В Visual и Preview проверьте размещение при разной ширине балки, порядок элементов, свободные фигуры и вариант, где условие `appearance` скрывает один из элементов потока.

## Настроить вычисляемое оформление {#visual-expressions}

1. Сначала определите область и владельца поля. В обычных и сводных балках и фоновых интервалах используйте `$task` и `$group` текущего интервала. В ячейке доступны `$group` и `$value`. В тултипе доступны данные области наведения и `$timeline.pointer`. Для меток используйте `$timeline.time`, `$timeline.selection` и, когда есть жест, `$timeline.drag`. Входные параметры доступны как `props.<имя>`.
2. Найдите нужный рецепт и макет. Внутри выбранного макета положите формулу в `appearance.expressions` нужного блока или в `appearance.rules[i].expressions` нужного условия. Сохраните обычное значение как запасное. Литералы переключателей в условии храните в `values`, а булевы выражения, такие как `"bold": "$task.delayMs > 0"`, в `expressions`. В Visual откройте контекстное меню переключателя и выберите **Задать выражением**. [Таблица ключей и полный SFC](/domain/components/timeline-recipes#visual-expressions).
3. При чтении результата проверяйте слои по порядку. Категория и условие выбирают рецепт. Ширина, условие и пауза выбирают макет. В выбранном макете совпавшие правила дополняют оформление по отдельным полям. Для каждого поля сначала берётся валидный результат формулы правила, затем его запасное значение. Если поле так и не задано, действуют следующие правила и базовое оформление. При замене одного поля сохраняйте остальные поля, выражения и порядок правил.
4. Фон, ширина и отступы всего тултипа задаются в `definition.expressions`, высота выбранного макета — в `content.heightExpression`. Для меток используйте `visual.expressions`, например `"startStroke.width": "props.markerWidth"`. [Контракты тултипов](/domain/components/timeline-overlays#tooltip-visual-expressions) и [меток](/domain/components/timeline-overlays#marker-visual-expressions).
5. После сохранения через MCP перечитайте Source и проверьте компиляцию. В Preview возьмите две записи с разными значениями контекста, узкий и широкий макеты, два одновременно подходящих правила и случай с пустым или ошибочным значением поля. Для тултипов проверьте смену значения ячейки, наведение на её заголовок и переход к глобальному правилу. Для пользовательской метки создайте по экземпляру до и после изменения выбора.

В визуальном поле непрозрачности вводится процент 0–100. В Source формула `"opacity": "(props.opacityPercent) / 100"` возвращает долю. Координаты хранятся по отдельному [контракту привязки](/domain/components/timeline-recipes#child-layout).

## Кавычки в Source {#source-quotes}

В `:recipe`, `:tooltip-settings`, `:marker-settings` и `:group-appearance` используйте JSON в одинарных кавычках атрибута. Сначала соберите объект, затем сериализуйте его один раз как JSON. Если строка выражения сравнивает ID, используйте двойные кавычки в самом выражении. В JSON они запишутся как обратная косая черта и кавычка.

```text
:tooltip-settings='{ "rules": [{ "when": "$timeline.pointer.columnId === \"resource\"", ... }] }'
```

Фрагмент выше показывает кавычки. Для полной формы правила используйте [пример тултипа](/domain/components/timeline-overlays#tooltips). HTML-парсер завершает атрибут на его внешней кавычке, даже если перед ней стоит обратная косая черта. Если нужна одинарная кавычка внутри такого атрибута, экранируйте её как `&#39;`, амперсанд как `&amp;`, знак меньше как `&lt;`. Ошибка `sfc-parse-error` с сообщением `Unterminated string constant` или `Attribute name cannot contain` часто возникает именно здесь. После MCP-записи обязательно проверьте Source компилятором или в «Проблемах» Configurator.

## Добавить вариант макета и тултип

1. Определите, где хранится макет. Для балки используйте `:recipe` на прямом дочернем `TimelineTaskRecipe`. Для ячейки правьте `:group-appearance`, путь `<columnId>.cellRecipe.layout`. Сохраните базовую геометрию и добавьте запись с уникальным `id`, `name` и собственным `recipe` в `variants`. Условие хранится строкой в `when`. Пороги `minWidthPx` и `maxWidthPx` относятся к ширине отрисовки. [Пример варианта](../domain/components/timeline-recipes#layout-variants).
2. Переопределение для всего рецепта хранится в `tooltip`, для основного макета в `baseTooltip`, для именованного варианта в `variants[i].tooltip`. Используйте `{ name, width, radius, padding, background, content, when? }`. Быстрый вариант содержимого — `{ format: 'text', value: 'Задержка' }`. В Source локальный тултип ячейки не распространяется на заголовок.
3. Для глобального тултипа добавьте в `:tooltip-settings` правило с явными `area` и `when`. Например, для заголовка колонки с `key="resource"` используйте `area: 'group-header'`, `when: '$timeline.pointer.columnId === "resource"'`. По локальному тултипу порядок такой: активный вариант, общий рецепт, первое совпавшее глобальное правило. [Полный пример и области](../domain/components/timeline-overlays#tooltips).
4. Для блока с пользовательским ID `status` добавьте в соответствующий прямоугольник `blockId: 'status'`. Условие читает `$timeline.pointer.blockId`. Внутренний `id` нужен для геометрии, `position.blockId` ссылается на внутренний `id` родителя.

## Настроить шкалу, прокрутку и метки

1. Для разных масштабов отредактируйте литерал `options.timeScale.zoomLevels`. Поставьте включительные `maxVisibleDurationMs` по возрастанию, у последнего уровня оставьте границу пустой. Для каждого укажите `preset`, `major` и `minor` со своим шагом. `visible: false` скрывает выбранную строку. Проверьте оба диапазона в Preview. [Рабочий пример](../domain/components/timeline-settings#уровни-зума-шкалы-времени).
2. Для прокрутки задайте общий активный вид в `options.scroll.appearance` и множитель `idleOpacity`. Прокрутите строки и панорамируйте за ползунок. После остановки дождитесь заявленного состояния покоя. Проверяйте обе оси, а также нижнюю панель, если она включена.
3. Настроенные линии и интервалы хранятся в `:marker-settings` → `configured`. Вычисляемое время передавайте как `{ expression: '$timeline.time.now' }`. Интервал с `openStart: true` и таким `endTime` подсвечивает прошлое. Для линии выделения проверяйте `$timeline.selection.task != null` и берите её `startTime`. Динамические значения возвращают Unix ms. [Примеры меток и контекст](../domain/components/timeline-overlays#configured-markers).
4. Пользовательские жесты — `personalVariants` с `id`, `name`, `kind` и `trigger`. Настройка отдельных записей и их оформление описаны в [пользовательских метках](../domain/components/timeline-overlays#personal-markers). Для проверки сохранения добавьте `.persist({ key })` на runtime-ноду `component(...)` и откройте Runtime Preview. Проверку повторите с эффективным фасетом целевого пользователя.

## Проверить

1. Повторно прочитайте сохранённый документ. Сверьте исходник, ID, входы, ключи повторений, оставшиеся связи и неизменность соседних блоков.
2. Проверьте компиляцию workspace версией `@endge/core`, которая понимает Timeline. При работе через один backend откройте «Проблемы» в Configurator или передайте это действие пользователю. Запись документа через MCP подтверждает прохождение валидации запроса, а проверка Source и Vue-рендера выполняется отдельно.
3. В [разрешённом браузере](./mcp#проверка-в-браузере-после-записи) откройте локальный Preview для `definePreviewProps` или Runtime Preview для фактических данных Composition, пресета и обработчиков. Проверьте задачи с каждым условием рецепта и без совпадения, видимость фигур, времена привязок и локализованные колонки. Проверьте несовпадающее условие варианта, паузу, переключение ширины, попадание в блок с ID, ячейку и заголовок, паузу метки и чистое состояние без выбора. Для группы проверьте синхронный зум, независимую прокрутку строк, изменение размеров и сохранение диапазона после обновления данных.
4. При запросе поставки покажите `endge_commit_plan` и следуйте процедуре [коммита workspace](/configurator/workspace-delivery). Укажите, какие проверки Source и Preview состоялись.

Если MCP не читает страницу, проверьте опубликованный Markdown по URI портала и `AGENT_DOCS_URL`. Ресурсы backend кешируются до десяти минут. Если Preview сообщает о неизвестном теге, проверьте версию Core и Configurator хоста. При ошибке «реализация пресета недоступна» проверьте регистрацию провайдера в Vue-хосте или доступность выбранного модуля в текущей ветке.
