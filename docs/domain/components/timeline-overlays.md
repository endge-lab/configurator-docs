---
description: "Тултипы, контекст указателя, условные и пользовательские метки TimelineChart. Контракты Source, Actions и сохранение состояния."
---

# Тултипы и метки TimelineChart

## Тултипы {#tooltips}

В секции **Тултипы** создайте глобальный рецепт, выберите область и заполните условие. `true` означает любое наведение в выбранной области. Новый график начинает без глобальных тултипов. Пустое условие пропускает рецепт. Шестерёнка секции открывает общие настройки показа и скрытия в миллисекундах. В Source это `:tooltip-settings` с `{ rules, timing: { delay, hideDelay } }`. При отсутствии `timing` задержка показа 300 мс, скрытия 0 мс.

Порядок разрешения для балки или ячейки:

1. Выберите отрисованный рецепт и его действующий вариант. Если у активного варианта есть тултип с выполненным условием, покажите его.
2. Проверьте тултип всего рецепта или колонки. Если его условие не выполнено, переходите к глобальным.
3. Из глобальных правил выбранной области возьмите первое действующее правило, чьё условие выполнилось. Если оно содержит варианты, сначала проверьте условия их макетов, затем основной макет.

Чтобы создать локальный тултип, вызовите **Переопределить тултип** из контекстного меню рецепта, колонки или варианта. Его конструктор открывается на той же странице. Поле области требуется только для глобального рецепта. Локальное `when` можно оставить пустым. Тултип колонки действует только в ячейке. Для заголовка создайте глобальное правило `area: 'group-header'` с условием по `$timeline.pointer.columnId`. В Source `recipe.tooltip` хранит тултип всего рецепта, `recipe.baseTooltip` — тултип основного макета, `recipe.variants[i].tooltip` — тултип дополнительного варианта. У колонки те же поля в `groupAppearance[columnId].cellRecipe.layout`. Пауза рецепта или варианта исключает его собственный тултип. Когда при удалении остаётся один макет, его тултип при наличии становится тултипом рецепта.

`rules[]` принимает `id`, `area`, `when` и оформление `name`, `width`, `radius`, `padding`, `background`, `opacity?`, `content`. Для простой строки используйте `content: { format: 'text', value: '...' }` или `format: 'markdown'`. Чтобы вычислить всю строку, задайте `expression: true` и выражение в `value`. Для конструктора используйте `content: { format: 'layout', recipe: { layout: ... } }` с [общей моделью макета](./timeline-recipes#child-layout). Глобальный рецепт может содержать `variants: [{ id, name, when, paused?, content }]` с `content.format: 'layout'`, а также `paused` и `basePaused`. Локальные переопределения содержат один макет.

В редакторе условия тултипа после `$timeline.pointer.area ===` можно выбрать допустимое значение из подсказки. Например, `group-header` означает заголовок колонки, а `ungrouped` — свободную область панели неназначенных задач. Указывать отдельное поле `area` в декларации глобального правила по-прежнему нужно.

```vue
<TimelineChart
  :data="props.timeline"
  :tooltip-settings='{
    "timing": { "delay": 150, "hideDelay": 0 },
    "rules": [
      {
        "id": "resource-header",
        "area": "group-header",
        "when": "$timeline.pointer.columnId === \"resource\"",
        "name": "Заголовок ресурса",
        "width": 180,
        "radius": 6,
        "padding": 8,
        "background": "#111827",
        "content": { "format": "text", "value": "Список ресурсов" }
      }
    ]
  }'
>
  <Column key="resource" field="title" title="Ресурс" />
</TimelineChart>
```

### Вычисляемые значения тултипа {#tooltip-visual-expressions}

У определения тултипа `expressions` хранит источники для `width` (80–1000 px), `padding` и `radius` (0–96 px), `fill`, `opacity` и параметров текстуры. Запасными остаются `width`, `padding`, `radius`, `background` и `opacity`. Например, для фона ячейки используйте `"expressions": { "fill": "$value === \"Delayed\" ? \"#b45309\" : null" }` рядом с `"background": "#111827"`. Для прозрачности в Source возвращайте долю 0–1. В поле Visual вводится процент 0–100.

Эти настройки принадлежат всему рецепту тултипа, в том числе его глобальным вариантам. Для отдельного макета задавайте `content.heightExpression` (1–4096 px), а для его блоков — `appearance.expressions` и правила [общей модели](/domain/components/timeline-recipes#visual-expressions). Если вычисление высоты недоступно, используется заданная высота или автоматический расчёт. Сначала выбирается один тултип по приоритету, затем вычисляется его оформление. Неподходящее значение одного визуального поля использует запасное значение выбранного тултипа.

## Контекст выражений {#timeline-context}

Используйте только переменные, которые доступны полю. Общий справочник синтаксиса находится в [SFC Expressions](/reference/sfc-expressions). Во внутренних Timeline-выражениях доступны поля времени из таблицы. В условиях тултипа дополнительно есть hit-test и выбор задач. В условиях и временах настроенных меток доступны выбор и жест перетаскивания.

| Путь | Значение |
| --- | --- |
| `$timeline.time.now` | Текущее время Unix в миллисекундах. Например, `$timeline.time.now + 900000`. |
| `$timeline.time.timezone` | Часовой пояс графика. |
| `$timeline.time.today.start`, `.yesterday.start`, `.tomorrow.start` | Полночь соответствующего календарного дня в зоне графика, Unix ms. Для следующей полуночи используйте `.tomorrow.start`, чтобы учесть перевод часов. |
| `$timeline.selection.taskIds`, `.task` | ID выбранных задач и данные одной выбранной задачи. Проверяйте `.task != null` перед чтением её полей. |
| `$timeline.drag` | В метках `null` вне жеста. Во время жеста доступны `task`, `startTime`, `endTime`, `startLabel`, `endLabel`, `targetGroupId` и `mode` (`full`, `start-time`, `end-time`). |
| `$timeline.pointer` | Hit-test при разрешении тултипа. Вне этого контекста не используйте координаты курсора в настройках макета. |
| `$task`, `$group`, `$value` | Интервал, строка и значение ячейки там, где объект доступен. Например, на шкале `$task` равно `null`. |

Области `pointer.area` принимают `task` (балка), `task-group` (агрегированная группа задач), `background`, `group` (ячейка строки), `group-header`, `time-scale`, `chart` (область графика без другого попадания), `ungrouped` (пустая часть панели неназначенных), `point`, `link`, `scrollbar`. Для балки в нижней панели проверяйте `area: 'task'` и `$task.groupId == null`.

`pointer.x` и `.y` — координаты указателя, `.time` — Unix ms или `null`. Доступны `taskId`, `groupId`, `columnId`, `pointId`, `linkId`, `recipeId`, `variantId` и `blockId`. Отсутствующие идентификаторы возвращаются как `null`, в том числе `variantId` для основного макета. `taskZone` различает `start-edge`, `body`, `end-edge`, `dragAction` отражает распознанный жест. Для условия по примитиву сначала добавьте ему ID контекстным меню конструктора. В Source пользовательский ID хранится как `blockId` на прямоугольнике или фигуре, а `position.blockId` указывает на внутренний идентификатор её родителя.

Для выбранной задачи в именованном блоке используйте условие `$timeline.pointer.taskId != null && $timeline.selection.taskIds.includes($timeline.pointer.taskId) && $timeline.pointer.blockId === "status"`. За пределами выбранной области это условие не вычисляется.

## Настроенные метки {#configured-markers}

В сборке с поддержкой областей в поле **Область отображения** выберите основную диаграмму, неназначенные задачи или обе области. В Source это `area: 'main' | 'ungrouped' | 'both'` внутри записи `configured[]`. По умолчанию линия и заливка интервала видны только в основной диаграмме. При выборе обеих областей положение метки по времени совпадает в двух панелях. Подпись остаётся на общей шкале времени. Если нижняя панель отключена, метки с `area: 'ungrouped'` скрыты. Сверьте [версии целевого хоста](/agents/timeline#host-compatibility) перед применением поля.

В **Настроенные метки** нажмите **+**, чтобы сразу создать линию. Затем выберите тип и задайте время вручную, выражением или кнопкой **Выбрать на графике** в заголовке. Для линии укажите точку, для интервала протяните диапазон. Клик по штриху, заливке или подписи макета открывает относящиеся к элементу настройки в тулбаре. Для подписи задаются предустановка, размер, цвет и смещения X/Y. Рецепт можно поставить на паузу в контекстном меню.

В Source используйте `:marker-settings`. В `configured[]` укажите уникальный `id`, `kind: 'line' | 'range'`, `time` и для конечного диапазона `endTime`. Поля времени принимают Unix ms, ISO 8601 со смещением или объект `{ expression: '...' }`. Условие `when` принимает булево значение или такой же объект. `openStart` и `openEnd` открывают соответствующую границу интервала. Достаточно одной конечной границы. Сохраняйте поле `time` даже при `openStart: true`, чтобы исходник соответствовал форме редактора.

- `visual.startStroke` и `visual.endStroke` задаются независимо как `{ color, width, style: 'solid' | 'dashed' }`.
- `visual.fill` — цвет, градиент или штриховка по [контракту заливки](./timeline-recipes#recipe-content). `visual.opacity` задаётся от 0 до 1.
- `visual.startLabel` и `endLabel` принимают `preset: 'hidden' | 'text' | 'badge' | 'dot' | 'diamond' | 'square' | 'triangle'`, `text` (строка или выражение), `color`, `background`, `size`, `offsetX`, `offsetY` в пикселях. По X ноль проходит через линию, по Y положительные значения опускают подпись.

```vue
<TimelineChart
  :data="props.timeline"
  :marker-settings='{
    "configured": [
      {
        "id": "elapsed",
        "kind": "range",
        "area": "both",
        "openStart": true,
        "time": 0,
        "endTime": { "expression": "$timeline.time.now" },
        "visual": {
          "fill": "#64748b",
          "opacity": 0.16,
          "endStroke": { "color": "#64748b", "width": 1, "style": "solid" },
          "endLabel": { "preset": "badge", "text": "Сейчас", "offsetX": 6, "offsetY": 0 }
        }
      },
      {
        "id": "selected-start",
        "kind": "line",
        "when": { "expression": "$timeline.selection.task != null" },
        "time": { "expression": "$timeline.selection.task.startTime" },
        "visual": { "startLabel": { "preset": "diamond", "color": "#2563eb", "size": 8 } }
      }
    ]
  }'
/>
```

Для будущего времени используйте `openEnd: true` и выражение текущего времени в `time`. Для направляющей перетаскивания проверяйте `$timeline.drag != null` и берите `$timeline.drag.startTime` или `.endTime`. Запишите статичную или вычисляемую метку и проверьте её с подходящим видимым диапазоном. С фиксированными историческими mock-данными «Сейчас» может лежать вне окна.

### Интервал смены при перетаскивании {#drag-shift-marker}

Приложение может передать в SFC вход `shiftByGroup` с подходящей сменой по ID каждой группы. Значения содержат `startTime` и `endTime` в Unix ms. Метка видит ID целевой группы, данные задачи и предлагаемые времена жеста. Фоновые интервалы группы в контекст метки автоматически не передаются.

Добавьте в `configured[]` эту запись, чтобы расширить границы смены на пять минут с каждой стороны.

```json
{
  "id": "drag-shift",
  "kind": "range",
  "when": { "expression": "$timeline.drag?.targetGroupId != null && props.shiftByGroup?.[$timeline.drag.targetGroupId] != null" },
  "time": { "expression": "props.shiftByGroup[$timeline.drag.targetGroupId].startTime - 5 * 60000" },
  "endTime": { "expression": "props.shiftByGroup[$timeline.drag.targetGroupId].endTime + 5 * 60000" },
  "visual": { "fill": "#64748b", "opacity": 0.16 }
}
```

Пример предполагает корректную пару времён на группу. Условие скрывает метку, если смена отсутствует, задача находится над нижней панелью или жест завершён либо отменён. При вставке JSON в атрибут SFC экранируйте `&&` как `&amp;&amp;`. Если выбор смены требует произвольной функции по расписанию и предлагаемому времени жеста, выполните её в коде хоста или программного пресета и обновляйте временную метку через API Nova. [Правила кавычек](/agents/timeline#source-quotes) · [Язык выражений](/reference/sfc-expressions).

## Пользовательские метки {#personal-markers}

В секции **Пользовательские метки** добавьте вариант, запишите комбинацию в строке триггера, выберите **Линия** или **Интервал** и настройте оформление. Каждый активный вариант создаёт метки своего типа. Линия ставится кликом, интервал протягивается. В Source используются `personalVariants` с `id`, `name`, `kind`, `trigger`, `paused?`, `closable?` и тем же `visual`. Если `personalVariants` задан пустым массивом, жесты создания отключены. Старые `user` и `kind: 'auto'` сохраняют поведение ранее настроенных жестов.

В сборке с поддержкой областей поле **Область отображения** сохраняется как `area` внутри записи `personalVariants[]`. Тень при постановке и новая метка используют выбранную область. Уже поставленная метка сохраняет область, записанную при создании.

```vue
<TimelineChart
  ref="chart"
  :data="props.timeline"
  :marker-settings='{
    "personalVariants": [
      {
        "id": "note",
        "name": "Заметка",
        "kind": "line",
        "area": "ungrouped",
        "closable": true,
        "trigger": [{ "event": "pointerdown", "button": 0, "modifiers": { "alt": true } }],
        "visual": { "startLabel": { "preset": "diamond", "color": "#7c3aed", "size": 10 } }
      }
    ]
  }'
/>
```

Для жестов используйте [TriggerSet](/domain/components/interactions#triggerset-из-effective-configuration) с `pointerdown`. `trigger` также может быть выражением, возвращающим массив событий. `closable: false` скрывает возможность удалить метку пользователем через диаграмму и меню **Мои метки**. Код приложения управляет записями по их экземплярным ID. ID варианта описывает способ создания и оформление, ID метки идентифицирует одну пользовательскую запись.

### Вычисляемое оформление меток {#marker-visual-expressions}

У настроенных и пользовательских меток выражения оформления лежат в `visual.expressions`. Для линии используйте `startStroke.color`, `startStroke.width` и соответствующие ключи `endStroke`. Для подписи используйте `startLabel.color`, `startLabel.background`, `startLabel.size`, `startLabel.offsetX`, `startLabel.offsetY` и соответствующие ключи `endLabel`. Запасные значения находятся в тех же визуальных частях. Ширина вычисляемого штриха принимается от 1 до 12 px. Смещения в px могут быть отрицательными. Для заливки интервала используйте `fill`, `fillFirst`, `fillSecond`, `fillAngle`, `stripeWidth`, `opacity` по [общей таблице полей](/domain/components/timeline-recipes#visual-expressions).

```json
{
  "startStroke": { "color": "#2563eb", "width": 2, "style": "solid" },
  "expressions": {
    "startStroke.color": "$timeline.selection.task?.accent",
    "startStroke.width": "props.markerWidth"
  }
}
```

Это пример объекта `visual`. Настроенная метка обновляет оформление при изменении используемого контекста, например времени, выбора или жеста. Оформление пользовательской метки вычисляется в момент создания и сохраняется с экземпляром. Для новой метки будет взят текущий контекст. У настройки времени и текста подписи своя форма `{ expression: "…" }`.

### Actions и сохранение

Вызывайте Timeline Actions через `ref` графика или типизированные Actions компонента. [Маршрутизация Actions TimelineChart](./timeline-chart#событие-и-фокус-по-задаче) показывает общую форму вызова.

| Action | Вход | Результат |
| --- | --- | --- |
| `timeline.listPersonalMarkers` | `{}` | Список экземпляров |
| `timeline.getPersonalMarker` | `{ id }` | Метка или `null` |
| `timeline.addPersonalMarker` | `{ variantId, time, endTime?, id? }` | ID созданной метки |
| `timeline.updatePersonalMarker` | `{ id, patch }` | Удалось ли обновить |
| `timeline.removePersonalMarker` | `{ id }` | Удалось ли удалить |
| `timeline.clearPersonalMarkers` | `{}` | Число удалённых пользовательских меток |

Передавайте время в Actions в Unix ms. Для интервала укажите оба времени и активный вариант соответствующего типа. API очистки действует только на пользовательские экземпляры. Настроенные метки принадлежат Source компонента.

Для восстановления между запусками используйте `component('schedule-chart').persist({ key: 'schedule-ui' })` в Composition. Общий ключ относится к runtime-ноду. Его дочерние TimelineChart и Table используют отдельные записи в этом пространстве. Дайте соседним графикам стабильные разные `ref` или `key`. Выбор **Хранилище настроек пользователей** рабочего пространства определяет локальное хранилище, IndexedDB, Endge Backend или отключённый режим с учётом эффективного фасета. Для проверки откройте Runtime Preview рабочей Composition, создайте метку, затем переоткройте тот же экран в том же пользовательском контексте. Отдельный Preview SFC проверяет отображение без постоянной записи. См. [persistence Composition](/reference/composition#persistence-runtime-состояния).
