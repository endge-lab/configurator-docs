---
description: "Настройки TimelineChart в SFC: источник данных, колонки, шкала, оформление, сортировка, метки и декларативные пресеты."
---

# Настройки и пресеты TimelineChart

Visual записывает настройки в Source компонента. При правке через [MCP](/agents/timeline) сначала прочитайте компонент и Composition, которая его монтирует. Например, `:options="props.chartOptions"` означает, что менять нужно поставщика `chartOptions`. Для независимой локальной настройки выберите место, которое соответствует назначению правки.

## Основные настройки

| Раздел Visual | Source | Что передать |
| --- | --- | --- |
| Данные, диапазон | `:data`, `:options` → `timeRange` | Данные с `groups`, `tasks` и другими коллекциями. Диапазон `{ start, end, min?, max? }` в Unix ms. Для синхронизированной группы используйте `:range` на `TimelineGroup`. |
| Размер и видимость | `:height`, `:min-height`, `:max-height`, `:hidden`, `:collapsed`, `title` или `:title` | Размеры в px, признаки видимости и текст подписи. Для перевода используйте `:title="t('timeline:title')"`. |
| Шкала | `:options` → `timeScale` | `enabled`, `height`, `minTickWidthPx`, `zoomLevels`. Вид задаётся у каждого уровня зума. |
| Прокрутка | `:options` → `scroll` | `horizontalBarEnabled`, `mainVerticalBarEnabled`, `ungroupedVerticalBarEnabled`. |
| Задачи без строки | `:options` → `ungroupedPanel` | `enabled`, `height`, `title`. При отсутствии заголовка используется `Unassigned tasks`. Строка `''` оставляет заголовок пустым. |
| Балки | `:options` → `tasks` | `height`, `rowGap`. Оформление отдельных балок задают [рецепты](./timeline-recipes). |
| Шкала времени → Часовой пояс | `timezone`, `:timezone`, `:options` → `timezone` | Идентификатор часового пояса или `local`. Для контекста используйте `:timezone="$context.timezone"`. |
| Пресет | `preset` или `:preset`, `:settings` | Имя подключённого пресета и объект параметров, объявленных его провайдером. |

В блоке **Размеры** очистите поле **Начальная высота** и подтвердите ввод, чтобы убрать значение `height` из Source.

Пример локальных опций:

```vue
<TimelineChart
  :data="props.timeline"
  :height="280"
  :options="{ timeScale: { enabled: true }, tasks: { height: 24, rowGap: 3 } }"
/>
```

## Уровни зума шкалы времени

В **Шкала времени** выберите вкладку нужной длительности. Двойной клик по вкладке или **Редактировать** в её контекстном меню открывает настройку границы уровня. Выберите вид шкалы для этой вкладки. Клик по верхней или нижней строке макета показывает её настройки в тулбаре. Значок глаза меняет видимость строки, поле шаблона управляет текстом подписи. Изменения сразу видны в Preview. Глобальные высота и диапазон зума находятся в **Основное**, часовой пояс — ниже редактора шкалы.

В `timeScale.zoomLevels` перечислите уровни от короткого окна до длинного. `maxVisibleDurationMs` — включительная граница в миллисекундах. Последний уровень без границы используется для всех больших окон. Для уровня доступны `preset: 'calendar' | 'ticks' | 'bands' | 'minimal'`, `major` и `minor`. Каждая строка принимает `step: { count, unit }`, `format` с настройками Intl, `labelTemplate` и `visible`. Шаг принимает `millisecond`, `second`, `minute`, `hour`, `day`, `week`, `month`, `year`. `labelTemplate: ''` скрывает только подписи, `visible: false` скрывает строку. Явное `zoomLevels: null` включает автоматический подбор даже при наличии массива в пресете. Старое `timeScale.preset` поддерживается в Source как резервный вид, глобального переключателя в Visual больше нет.

```vue
<TimelineChart
  :data="props.timeline"
  timezone="Europe/Moscow"
  :options='{
    "timeRange": { "start": 1794988800000, "end": 1794992400000 },
    "timeScale": {
      "zoomLevels": [
        {
          "maxVisibleDurationMs": 7200000,
          "preset": "ticks",
          "major": { "step": { "count": 1, "unit": "hour" }, "format": { "hour": "2-digit", "minute": "2-digit" }, "labelTemplate": "{time}" },
          "minor": { "step": { "count": 15, "unit": "minute" }, "format": {}, "visible": false }
        },
        {
          "preset": "bands",
          "major": { "step": { "count": 1, "unit": "day" }, "format": { "day": "numeric", "month": "short" } },
          "minor": { "step": { "count": 6, "unit": "hour" }, "format": { "hour": "2-digit" } }
        }
      ]
    }
  }'
/>
```

### Полосы прокрутки и привязка

В **Полосы прокрутки** обе оси видны на одном макете. Клик по дорожке, ползунку или захвату меняет набор кнопок тулбара. Оформление задаётся для активности. В покое множитель `scroll.appearance.idleOpacity` применяется к активной прозрачности. `1` сохраняет активный вид, `0` скрывает полосу, промежуточные значения допускают плавный переход `idleTransitionMs` в миллисекундах. Также доступны `trackVisible`, `trackColor`, `thumbFill` (цвет или `{ type: 'linear-gradient', from, to, angle }`), `radius` и `thickness` (8–32 px). `grips.horizontal` и `grips.mainVertical` принимают поля `start` и `end` с `shape: 'circle' | 'square' | 'triangle'`, `size` и `color`. Поведение захватов задаёт `scroll.resize`. Нижняя панель использует то же оформление.

В **Привязка ко времени** заполните только нужные поля. Шаг в формате `15m5s` округляет время при переносе и изменении границы. В Source такой шаг соответствует `snap: { scale: 'second', step: 905 }`. Липкость `snapProximityPx` задаёт радиус притяжения к метке или краю задачи в своей группе. Очищенное поле отключает соответствующее действие.

## Колонки

Раскройте **Колонки** в левом меню. Кнопка **+** добавляет колонку, выбор её имени открывает настройки. Перетащите колонку за ручку, чтобы изменить порядок. Контекстное меню позволяет поставить колонку или её вариант на паузу, добавить вариант макета, переопределить тултип, дублировать и удалить. Пауза всей колонки скрывает её с сохранением позиции и настроек. Сортировка настраивается на странице колонки.

Для готового массива используйте `:columns` с уникальным `id` и `field` у каждой колонки, необязательными `title`, `width`, `sortable` и `paused`. Для вычисляемых заголовков и значений объявите прямых дочерних `Column` со стабильным `key`. В `:value` доступен `$group` текущей строки, `:title` вычисляется без конкретной строки. Пауза записывается как `paused: true` в массиве или `paused` у дочернего `Column`.

```vue
<TimelineChart :data="props.timeline">
  <Column key="resource" field="title" :title="t('timeline:columns.resource')" :width="180" sortable />
  <Column key="summary" :title="t('timeline:columns.summary')" :value="$group.title" />
</TimelineChart>
```

Колонки идут в порядке Source. При дублировании Конфигуратор создаёт новый ключ и копирует декларативные настройки оформления и сортировки колонки. При переименовании ключа в Source проверьте ссылки в оформлении, группировке и сортировке. Одновременные `:columns` и `Column` дают `sfc-timeline-column-conflict`.

## Группировка строк {#row-grouping}

В Visual откройте **Группировка строк**. В режиме дерева из данных связи берутся из `data.groups[].parentId`. Режим **По полям и выражениям** строит уровни над исходными корневыми строками. Дочерние ветки остаются внутри исходных строк. ID исходных строк и ссылки задач, точек и связей сохраняются. В правилах оформления и фильтрации у вычисляемой строки доступны `$group.title`, `$group.groupingLevel` (начиная с 1) и `$group.groupingKey`.

```vue
<TimelineChart
  :data="props.timeline"
  :grouping="{
    mode: 'levels',
    levels: [{ field: 'terminal' }, { expression: '$group.sector' }],
    defaultExpanded: true,
    disclosureColumnId: 'resource'
  }"
>
  <Column key="resource" field="title" title="Ресурс" />
</TimelineChart>
```

- `levels` задаёт порядок сверху вниз. Уровень принимает `{ field: 'terminal' }` или `{ expression: '$group.terminal' }`. Путь может вести к вложенному полю. В выражениях доступны исходная строка `$group` и привязки SFC. Значения ключей — строки, числа и логические значения. Пробелы по краям строки отбрасываются. Пустые, отсутствующие и неподдерживаемые значения образуют ветку **Без значения** с ключом `null`. Незаполненные уровни пропускаются.
- `defaultExpanded` задаёт начальное состояние веток без явного `expanded`. `disclosureColumnId` задаёт колонку со стрелкой и подписью вычисляемой группы. При отсутствии ID или соответствующей колонки используется первая колонка. Если колонок нет, адаптер добавляет колонку с названием строки. Проверьте результат в правом Preview. При плоских данных без `parentId` и без уровней нет веток, которые можно раскрыть. Стрелка видна только на строках с дочерними группами. Начальное состояние не меняет явно заданное `expanded` или текущее состояние уже открытой ветки.
- Например, путь `['A', 'east']` даёт ID `endge:group:["A","east"]`. Префикс `endge:group:` зарезервирован в режиме вычисляемых уровней. Функция `timelineGroupingGroupId(path)` из `@endge/core` собирает тот же ID из подготовленного массива ключей. При смене порядка уровней сверьте ссылки на вычисляемых родителей, включая `groupId` сводных интервалов.
- Сводная балка — переданный интервал из `data.tasks` с `showWhenGroup: 'collapsed'` на строке родителя. Расчётом интервала владеет поставщик данных, оформлением — [сводный рецепт](./timeline-recipes#recipe-targets). Нативная группировка задач внутри строки настраивается отдельно.

В пресете используйте поле `grouping` с тем же объектом. Локальный `:grouping` заменяет настройку пресета целиком. Привязка всего объекта через prop редактируется в Source.

## Оформление {#appearance}

При выборе колонки в левом меню сразу открывается редактор её макета. Начальный макет содержит текст с выражением `$value`, которое выводит выбранное поле или результат `:value`. В редакторе доступны те же блоки, компоновка и **Условия элемента**, что и у балки. В выражениях доступны `$group` (данные строки) и `$value` (значение колонки).

Внизу предпросмотра выберите группу в поле **Пример**. Кнопка рядом открывает JSON выбранной группы. Правка начального макета создаёт рецепт в `:group-appearance` в Source и обновляет график. Размер содержимого задаёт ячейка Timeline. Для размещения доступны пиксельные и относительные координаты.

- `:column-presentation` задаёт общие параметры отображения колонок. Точечное оформление из `:group-appearance` задаётся по ключу колонки. Значение принимает `false` или объект с необязательными полями `base`, `rules` и `cellRecipe`. Поле `cellRecipe: { enabled, layout }` хранит рецептурный макет ячейки с исходным деревом и необязательными `variants`, `tooltip` и `baseTooltip`. Выбор варианта проверяет условие и границы ширины ячейки по тому же контракту, что и для [балок](./timeline-recipes#layout-variants). Локальный тултип колонки действует в теле ячейки. Для заголовка используйте глобальное правило с областью `group-header`. Если ранее сохранённый макет выключен, его можно включить кнопкой **Применить сохранённый макет** или правкой макета. Правила `base` и `rules: [{ id, when, appearance }]` из существующего Source и пресетов продолжают читаться. Они могут влиять на фон и цвет по умолчанию.
- В конструкторе ячейки для визуальных формул используйте [`appearance.expressions` и `appearance.rules[i].expressions`](./timeline-recipes#visual-expressions) внутри выбранного макета. `$group` содержит текущую строку, `$value` — значение этой колонки. Макет ячейки и её локальный тултип используют значение одной и той же ячейки.
- Оформление ячейки принимает `mode: 'text' | 'indicator' | 'layout'`, `color`, `background`, `fontSize`, `fontWeight`, `padding`, `align`, `overflow: 'clip' | 'ellipsis'`, `format: 'text' | 'number' | 'percent' | 'date'`. Для поддерживаемых динамических полей передавайте `{ expression: '...' }`. `indicator` и `layout` задаются блоками с `id` и `type: 'row' | 'column' | 'text' | 'icon' | 'dot' | 'meter'`. Вложенные блоки идут в `children`, условие — в `when`.
- `:interaction-appearance` принимает `groupHover` (источник `labels`, `tasks` или `row`, цель `labels`, `chart` или `row`), `selection`, `taskHover`, `dragPreview: 'shadow' | 'task'`, `dragShadow` и `dragOrigin`. Контуры используют `{ color?, width?, radius?, dash? }`; выделение — `{ color?, width?, offset?, radius?, minVisibleWidth? }`, где `radius` также может быть `'auto'`. `false` отключает соответствующее оформление. Для отдельного рецепта используйте `:selection-highlight` с тем же контрактом выделения.

```vue
<TimelineChart
  :data="props.timeline"
  :group-appearance='{ "resource": { "base": { "fontWeight": 600 } } }'
  :interaction-appearance='{ "selection": { "color": "#2563eb", "width": 2 }, "dragPreview": "shadow" }'
>
  <Column key="resource" field="title" :title="t('timeline:columns.resource')" />
</TimelineChart>
```

## Сортировка и фильтры

`:sort-settings` принимает:

- `groupOrder` и `taskOrder` как упорядоченные массивы `{ expression, direction?, nulls? }`. `direction` принимает `asc`, `desc`, `selected`, `nulls` — `first` или `last`. В правилах задач доступны `$task` и `$group`, в правилах строк — `$group`.
- `groupFilter` и `taskFilter` как `{ match: 'all' | 'any', rules: [...] }`. Правило имеет вид `{ expression }` или `{ field, operator, value? }`, где `field` — выражение, например `"$task.kind"`. Операторы: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `contains`, `empty`, `not-empty`.
- `columns` по ключу колонки. Значение имеет вид `{ controls, renderer?, variants }`. `controls` принимает `button`, `menu`, `buttons`, `custom`. Для `custom` проверьте провайдера заголовка. Вариант задаётся как `{ id, label, icon?, defaultDirection?, keys }` с уникальным `id` и непустым массивом ключей. `direction: 'selected'` в ключе использует направление, выбранное в контроле.

Порядок групп применяется внутри каждого уровня дерева. Сортировка по заголовку колонки имеет приоритет, поэтому сначала снимите её, чтобы проверить `groupOrder`. Добавьте ключ, значения которого различаются у соседних строк. `taskOrder` меняет порядок укладки пересекающихся задач внутри строки. Пустой список ключей в редакторе возвращает стандартный или унаследованный порядок задач. Остальные локальные правила переопределяют соответствующий раздел пресета, а `columns` объединяются по ключам. Для групп, фильтров и колонки явный `null` отключает унаследованное правило.

```vue
<TimelineChart
  :data="props.timeline"
  :sort-settings='{
    "groupOrder": [{ "expression": "$group.title", "direction": "asc" }],
    "taskFilter": { "match": "all", "rules": [{ "field": "$task.kind", "operator": "ne", "value": "hidden" }] }
  }'
/>
```

## Тултипы и метки

- [Тултипы, метки и контекст выражений](./timeline-overlays) содержит приоритеты тултипов, области курсора, JSON для меток, Actions и persistence.
- Для оформления тултипа или ячейки действуют общие правила [макета](./timeline-recipes#child-layout). Время как локальная координата доступно для балки с временной геометрией.

<a id="timeline-marker-context"></a>

Контекст `$timeline` и примеры условий приведены в [справочнике выражений Timeline](./timeline-overlays#timeline-context).

## Подключение и авторинг пресета

Для локальных правил одного графика достаточно SFC. Выносите настройки в пресет, когда они нужны нескольким графикам или рабочим пространствам.

1. Для существующего пресета найдите его имя, модуль и точную версию. Проверьте `contributes.timelinePresets` в manifest и контракт `settings` провайдера. Подключите модуль в `Composition.resources` через `module(identity, version)` либо используйте уже настроенный [пресет рабочего пространства](/configurator/modules#пресеты-timelinechart-рабочего-пространства). Пресет активной ветки имеет приоритет при совпадении имён.
2. Укажите имя в `preset` и передайте в `:settings` параметры, объявленные провайдером. Локальный `:options` уточняет настройки пресета, а локальные колонки заменяют его колонки. Локальные рецепты идут перед рецептами декларативного пресета. Сохраняйте узкие переопределения: широкое условие в первом локальном рецепте может перекрыть остальные.
3. Для программных провайдеров используйте [модуль формата 1](/configurator/modules#формат-сборки) с `module.js`. Регистрация и callbacks выполняются в хосте.
4. Если Backend и хост поддерживают формат 2, можно упаковать декларативный пресет в ZIP с `manifest.json` и `timeline-presets.json`. Для варианта с кодом добавьте `module.js` и `moduleCode: true` в manifest. У формата 2 поле `profiles` относится к замене именованных профилей программного провайдера и требует его кода.

Пример manifest декларативного модуля без кода:

```json
{
  "identity": "resource-chart",
  "version": "1.0.0",
  "formatVersion": 2,
  "hostApi": 1,
  "contributes": { "timelinePresets": [{ "name": "resource-chart", "label": "Ресурсы" }] }
}
```

Файл `timeline-presets.json` содержит массив определений. У каждого `name` совпадает с объявлением в manifest. В модуле без кода определение нужно для каждого объявленного имени. Доступны `options`, `columns`, `columnPresentation`, `groupAppearance`, `grouping`, `interactionAppearance`, `sorting`, `markers` и `recipes`. У рецептов используйте `id`, `name?`, `target?`, `kind?`, `when?`, `paused?`, `selectionHighlight?` и `recipe`. Выражения записываются строками. Для `target` используйте `task`, `summary` или `background`. Рецепт с явно заданным назначением и без `kind` и `when` служит запасным для своей категории. Для рецепта без `target` сохраняется исходный порядок выбора.

```json
[
  {
    "name": "resource-chart",
    "options": { "tasks": { "height": 24 } },
    "grouping": { "mode": "levels", "levels": [{ "field": "terminal" }] },
    "recipes": [{
      "id": "maintenance",
      "target": "task",
      "kind": "maintenance",
      "recipe": { "layout": { "id": "body", "type": "rect", "fill": "#64748b" } }
    }]
  }
]
```

В Visual откройте **Основное → Пресеты**. Кнопка **Сохранить как пресет** находится справа от списка пресетов и доступна администратору платформы.

Публикуйте ZIP через Configurator или [API каталога](/agents/modules#проверить-или-опубликовать-zip-через-api), когда есть соответствующие права. При обновлении архива задайте новую точную версию. После публикации примера добавьте `resourcePreset: module('resource-chart', '1.0.0')` в `resources` целевой Composition, затем `preset="resource-chart"` в `TimelineChart`. Обе правки документов можно сохранить через MCP. Сверьте эффективную привязку и Runtime Preview. Backend `0.26.0` принимает архив формата 1. Сам график и локальные рецепты в SFC работают без отдельной публикации модуля.
