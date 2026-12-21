---
description: "TimelineChart в обычном проекте на JS, TypeScript или Vue 3. Монтаж, две связанные задачи, обновление по id, события, синхронизация и очистка."
---

# TimelineChart в приложении

Сначала определите, кто создаёт график. В обычном приложении код ниже создаёт и уничтожает экземпляр. В [Component SFC Endge](/agents/timeline) этим занимается адаптер. Если вы пишете [пресет Endge](/domain/components/timeline-chart#пресет-приложения), используйте готовый `chart` из `mounted` и возвращайте функцию отписки.

## Выберите версию

Проверьте версию `@nova-lab/timeline` в lockfile приложения. Первая строка [указателя API](/reference/contracts/timeline/) показывает версию Configurator, по которой собран справочник. Для нового проекта возьмите команду установки из [Install and mount](/reference/contracts/timeline/guide#install-and-mount). Если версии различаются, сверяйте сигнатуры с декларациями установленного пакета. Не обновляйте зависимость ради примера.

## Первый график на JavaScript или TypeScript

Сохраните модуль как `schedule.js` в проекте с ESM и сборщиком. Для TypeScript используйте `schedule.ts` и замените параметры функции на `(host: HTMLElement, id: string)`. Время задаётся в миллисекундах Unix. У строк и задач должны быть устойчивые идентификаторы. В этом примере конец подготовки связан с началом погрузки.

```js
import { TimelineChart, TimelineEvents } from '@nova-lab/timeline'

/** @param {HTMLElement} host @param {string} id */
export function mountSchedule(host, id) {
  const start = Date.parse('2026-05-01T08:00:00Z')
  const hour = 3_600_000
  const end = start + 4 * hour
  const chart = TimelineChart.mount(host, {
    id,
    width: '100%',
    height: '100%',
    data: {
      groups: [{ id: 'gate-1' }],
      tasks: [
        { id: 'prepare', groupId: 'gate-1', startTime: start, endTime: start + hour },
        { id: 'load', groupId: 'gate-1', startTime: start + 2 * hour, endTime: start + 3 * hour },
      ],
      links: [{
        id: 'sequence',
        from: { type: 'task', taskId: 'prepare', side: 'end' },
        to: { type: 'task', taskId: 'load', side: 'start' },
      }],
    },
    options: {
      timeRange: { min: start, max: end, start, end },
      groups: { columns: [{ id: 'gate', title: 'Выход', width: 140, data: group => group.id }] },
    },
  })
  const stop = chart.on(TimelineEvents.RangeChanged, range => console.log(range.start, range.end))
  return {
    chart,
    delayLoading() {
      chart.update({ tasks: [{ id: 'load', endTime: start + 3.5 * hour }] })
    },
    dispose() {
      stop()
      chart.destroy()
    },
  }
}
```

Дайте контейнеру высоту до монтирования. Вызывайте функцию после появления элемента в DOM. У каждого одновременно открытого графика должен быть свой `id`.

```html
<div id="schedule" style="height: 360px"></div>
<button id="delay">Продлить погрузку</button>
<script type="module">
  import { mountSchedule } from './schedule.js'
  const view = mountSchedule(document.querySelector('#schedule'), 'gate-plan')
  document.querySelector('#delay').onclick = view.delayLoading
</script>
```

При удалении экрана снимите обработчик кнопки и вызовите `view.dispose()`. Для частичных изменений используйте `chart.update` с идентификаторами, для замены всего набора данных вызывайте `chart.data(snapshot)`. Входные массивы и формат связей описаны в [TimelineRootData и TimelineAnchorInput](/reference/contracts/timeline/data#timelineanchorinput).

## Типы для TypeScript

Если у задачи есть собственные поля, передайте оба типа при монтировании. Например, в `schedule.ts` добавьте следующие объявления и замените `TimelineChart.mount(host, …)` на `TimelineChart.mount<Gate, Job>(host, …)`. В каждую задачу добавьте поле `status`.

```ts
import type { TimelineGroupInput, TimelineTaskInput } from '@nova-lab/timeline'

type Gate = TimelineGroupInput & { terminal?: string }
type Job = TimelineTaskInput & { status: 'planned' | 'done' }
```

Теперь `chart.update({ tasks: [{ id: 'load', status: 'done' }] })` проверяется по типу `Job`. В [формате обновлений](/reference/contracts/timeline/data#timelinerootupdatedata) идентификатор обязателен, остальные поля можно передать частично.

## Vue 3

Положите этот компонент рядом с `schedule.js`. Если модуль сохранён как `schedule.ts`, замените путь импорта на `./schedule`. Передайте уникальный `chartId` и сохраняйте его до размонтирования.

```vue
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { mountSchedule } from './schedule.js'

const props = defineProps({ chartId: { type: String, required: true } })
const host = ref(null)
let view
onMounted(() => {
  view = mountSchedule(host.value, props.chartId)
})
onBeforeUnmount(() => view?.dispose())
</script>

<template>
  <div ref="host" style="height: 360px" />
  <button @click="view?.delayLoading()">Продлить погрузку</button>
</template>
```

## Синхронизация и проверка

Для двух уже смонтированных экземпляров вызовите `const link = TimelineChart.linkViewports([first.chart, second.chart])`. Вызовите `link.dispose()` до уничтожения экземпляров. Для синхронизации через Nova Core см. [timelineSync](/reference/contracts/timeline/guide#neutral-synchronization-endpoint). Для группы внутри Endge используйте [TimelineGroup](/domain/components/timeline-group).

1. Найдите строку `gate-1` и две задачи. Если холст пустой, проверьте высоту контейнера, единицы времени, видимый диапазон и совпадение `groupId` с `groups[].id`.
2. Нажмите кнопку. У второй задачи конец сдвинется с 11:00 на 11:30 UTC, первая останется на месте. Проверьте результат через `chart.getData()`.
3. В Chromium наведите курсор на шкалу справа от колонок и прокрутите колесо вверх с зажатым Ctrl. В этом примере появится событие `time.range`. Для программного изменения через `chart.setViewport(...)` слушайте `TimelineEvents.ViewportChanged` (`viewport.changed`). Поле `origin` различает `api`, `user` и `sync`. Текущий диапазон находится в `event.current.timeRange`. См. [параметры событий](/reference/contracts/timeline/events#timelineeventpayloads).
4. После ухода с экрана убедитесь, что `TimelineChart.has(id)` возвращает `false`. Снова откройте экран и проверьте отсутствие повторных подписок.

Через MCP начните с `reference/contracts/timeline/index.md`. Методы находятся в `chart.md` у `TimelineChartHandle` и `TimelineRootApi`, события в `events.md`, готовые примеры плагинов, графики и синхронизации в `guide.md` того же каталога.
