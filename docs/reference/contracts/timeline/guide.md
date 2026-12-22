---
description: "Примеры из README Timeline для TypeScript и JavaScript. Монтаж, данные, плагины, события, синхронизация, отрисовка и очистка."
---

# Timeline · Руководство пакета

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

## Contents

- [Install and mount](#install-and-mount)
- [Data model](#data-model)
- [Chart and handle API](#chart-and-handle-api)
- [Options](#options)
- [Profiles and recipes](#profiles-and-recipes)
- [Annotations and interactions](#annotations-and-interactions)
- [Plugins](#plugins)
- [Events](#events)
- [Link multiple viewports](#link-multiple-viewports)
- [Visual customization and rendering](#visual-customization-and-rendering)
- [Lifecycle and ownership](#lifecycle-and-ownership)

## Neutral synchronization endpoint

`timelineSync` is available from `@nova-lab/timeline/sync`. It adapts a live TimelineChart handle to Nova Core's `NovaSyncParticipant`; Timeline does not import or depend on Charts.

```ts
import { timelineSync } from '@nova-lab/timeline/sync'
const endpoint = timelineSync(chart, { scaleId: 'time', selection: 'all' })
// Register endpoint in a NovaSyncScope or pass it to an integration facade.
// Ports: viewport (milliseconds), scrollY, ungroupedScrollY, selection.
endpoint.dispose()
```

Selection defaults to tasks; `selection: 'all'` includes distinct task, point and link references and preserves mixed selection even in an exclusive selection scope. Changes publish the actual applied viewport after Timeline constraints. Disposing the endpoint releases subscriptions without destroying the chart. Destroying the chart disposes subscribed endpoints; subsequent reads and writes reject. Aborted synchronization writes leave chart state unchanged.

The sync entrypoint also exports these types:

```ts
import type { NovaSyncParticipant } from '@nova-lab/core'

export interface TimelineSyncRef { type: 'task' | 'point' | 'link'; key: string }
export interface TimelineSyncOptions { selection?: 'tasks' | 'all'; scaleId?: string }
export interface TimelineSyncEndpoint extends NovaSyncParticipant { dispose: () => void }
```

`scaleId` defaults to `'time'`. `chart.getSelectedTaskIds()` reads the current
task selection. `chart.onDispose(listener)` returns an unsubscribe function
and lets integrations release their resources during chart destruction.

## Install and mount

This ESM package includes TypeScript declarations. The `dev` tag tracks development releases; pin an exact version for reproducible applications. [The complete API reference](./index) contains every exported value, type, option, event payload and method signature.

```bash
npm install @nova-lab/timeline@2.3.0-dev.66
```

Give the host an actual size; `width: '100%'` and `height: '100%'` use its
available space. All times in the data API are Unix milliseconds.

```html
<div id="timeline" style="width:100%;height:480px"></div>
```

```ts
import { TimelineChart, TimelineEvents } from '@nova-lab/timeline'

const start = Date.parse('2026-05-01T00:00:00Z')
const end = Date.parse('2026-05-02T00:00:00Z')

const chart = TimelineChart.mount('#timeline', {
  id: 'plan',
  width: '100%',
  height: '100%',
  data: {
    groups: [{ id: 'team-a' }],
    tasks: [{
      id: 'task-1',
      groupId: 'team-a',
      startTime: start,
      endTime: start + 3_600_000,
    }],
  },
  options: {
    timeRange: { min: start, max: end, start, end },
    groups: {
      columns: [{
        id: 'team',
        title: 'Team',
        width: 180,
        data: group => group.id,
      }],
    },
  },
})

const stop = chart.on(TimelineEvents.RangeChanged, ({ start, end }) => {
  console.log('User changed the visible range', start, end)
})
chart.setTheme('dark')
chart.resize({ width: 960, height: 480 })

// Call this from the host teardown lifecycle:
const destroy = () => {
  stop()
  chart.destroy()
}
```

`TimelineChart.mount(target, config)` takes a CSS selector or `HTMLElement` and
returns a `TimelineChartHandle<G, T>`. Supply your own `G extends
TimelineGroupInput` and `T extends TimelineTaskInput` for typed domain fields:
`TimelineChart.mount<MyGroup, MyTask>(host, config)`. `id` and the target element
must each be unique among live charts. A failed mount rolls back its owned
resources.

| Mount setting | Purpose |
| --- | --- |
| `data`, `options` | Initial domain snapshot and partial timeline options. |
| `taskProfiles`, `visualProfiles` | Recipe-based rendering for tasks, backgrounds, points, and links. |
| `taskProfileBy`, `resolveTaskProfile`, `defaultTaskProfile` | Additional task-profile selection controls. |
| `assets` | Nova asset bundles used by drawable recipes. |
| `plugins` | Built-in or custom plugins. |
| `width`, `height`, `maxDpr` | Stage size and device-pixel-ratio ceiling. |
| `theme`, `themes` | Active theme ID and theme definitions. |
| `renderer` | Nova renderer: `'webgl'`, `'web2d'`, or `'2d'` (or `RendererType`). |
| `loop` | Continuous render loop; default `false`, so invalidation drives frames. |
| `sync` | Root sync mode, `false` or `'auto'`. |
| `rootClassName`, `styleSheet` | Root DOM class and optional CSS text. |

### Mount into an existing Nova scene

Pass a mounted Nova node and a rectangle in that node's coordinates.

```ts
const chart = TimelineChart.mountInScene(parent, {
  id: 'plan',
  bounds: { x: 24, y: 60, width: 640, height: 360 },
  data,
})

const unsubscribe = chart.on(TimelineEvents.ViewportChanged, onViewportChanged)
chart.api.setRange(start, end)
chart.resize({ x: 24, y: 60, width: 720, height: 360 })
unsubscribe()
chart.destroy()
```

The host application supplies the canvas, renderer, frame scheduler and DPR.
Scene instance IDs are unique within the host Nova application. An embedded
handle subscribes to its own chart events and releases its region when it or
its parent is disposed. To enable the chart's history shortcuts, supply its
own focusable element as `keyboardTarget`.

## Data model

`TimelineRootData` has independent `groups`, `tasks`, `backgrounds`, `points`,
and `links` arrays. IDs identify entities for subsequent updates. `getData()`
returns the current snapshot. Group and task input contracts are:

| Input | Required fields | Common optional fields |
| --- | --- | --- |
| Group | `id` | `parentId`, `expanded`, `visible`, `allowOverlap`, `ports`. |
| Task | `id`, `groupId`, `startTime`, `endTime` | `type` (`range`, `background`, `task-group`), `kind`, `profile`, `visible`, `showWhenGroup`, `selectable`, `editable`, `ports`, `taskGroupKey`, `custom`. |
| Point | `id`, `time` | `groupId`, `taskId`, `offsetY`, `kind`, `profile`, `label`, `visible`, `interactive`, `selectable`, `editable`, `ports`, `custom`. |
| Link | `id`, `from`, `to` | `kind`, `profile`, `label`, `visible`, `interactive`, `selectable`, `editable`, `route`, `custom`. |

`groupId: null` places a task in the ungrouped panel. `showWhenGroup` can be
`'expanded'`, `'collapsed'`, or `'always'`; the latter is the default.
Backgrounds are supplied through the separate `backgrounds` array. Task
`editable` can be a boolean or an object with `startTime`, `endTime`, `group`
and optional `move`. A point may anchor to a task or to time/group. Link
endpoints (`TimelineAnchorInput`) can anchor to a task, background, point, or
absolute time; task/background anchors accept `side` and `y`, and any endpoint
may specify `port` or `portId`.

```ts
chart.add({
  backgrounds: [{
    id: 'shift',
    type: 'background',
    groupId: 'team-a',
    startTime: start,
    endTime: end,
  }],
  points: [{ id: 'milestone', time: start + 1_800_000, groupId: 'team-a' }],
  links: [{
    id: 'dependency',
    from: { type: 'task', taskId: 'task-1', side: 'end' },
    to: { type: 'point', pointId: 'milestone' },
  }],
})
chart.update({ tasks: [{ id: 'task-1', endTime: start + 5_400_000 }] })
chart.remove({ links: ['dependency'], points: ['milestone'] })
const snapshot = chart.getData()
chart.data(snapshot) // Replace the full snapshot when restoring saved data.
```

`data(snapshot)` replaces the entire data snapshot; `add` merges new entities,
`update` patches existing IDs, and `remove` accepts ID arrays. The methods
also accept `TimelineHistoryMutationMeta`: `history` (`auto`, `record`, `skip` or
boolean), `source` (`user`, `api`, `external`, `history`), `label`,
`mergeKey`, and `event`. For example, to keep an external data feed out of
undo history:

```ts
chart.update({ tasks: [{ id: 'task-1', endTime: end }] }, {
  source: 'external',
  history: 'skip',
})
```

## Chart and handle API

`TimelineChart` is the registry/factory. Its public members are:

| Member | Meaning |
| --- | --- |
| `mount(target, config)` | Mount and return a handle. |
| `get(id)` / `has(id)` / `list()` | Look up, check, or enumerate live handles. |
| `unmount(id)` | Destroy by ID; returns `false` when absent. |
| `linkViewports(charts, options)` | Connect two or more existing handles. |
| `plugins` | Factories and controllers for built-in plugins. |

```ts
console.log(TimelineChart.has('plan'))
console.log(TimelineChart.get('plan')?.canvas)
console.log(TimelineChart.list().map(item => item.id))
// TimelineChart.unmount('plan') is equivalent to destroying that live handle.
```

The handle combines `TimelineRootApi` with instance ownership:
`id`, `target`, `canvas`, `on`, `once`, `off`, `setTheme`, `resize`, and
`destroy`.

| Handle operation | Result or effect |
| --- | --- |
| `options()` / `options(patch)` | Read resolved options or apply a partial patch and return options. |
| `getViewport()` | Read `timeRange`, `mainScrollY`, `ungroupedScrollY`. |
| `setViewport(patch, { source? })` | Change any viewport axes in one update. |
| `setRange(start, end)` | Set visible time window through the range update path. |
| `getData()` / `data(snapshot, meta?)` | Read or replace data. |
| `add(items, meta?)` / `update(patches, meta?)` / `remove(ids, meta?)` | Mutate entities by ID. |
| `focusOnTask(id, options?)` | Move viewport to a task; returns whether it succeeded. |
| `expandGroup(id)` / `collapseGroup(id)` / `toggleGroup(id)` / `setGroupExpanded(id, bool)` | Change one group; each returns a boolean. |
| `expandGroupBranch(id)` / `collapseGroupBranch(id)` | Change an entire group subtree; return a boolean. |
| `selectTasks(ids, { clearPrevious? })` | Select tasks. |
| `selectPoints(ids, { clearPrevious? })` / `unselectPoints(ids)` | Add/remove point selection. |
| `selectLinks(ids, { clearPrevious? })` / `unselectLinks(ids)` | Add/remove link selection. |
| `selectAnnotations({ points?, links? }, { clearPrevious? })` | Select both annotation kinds. |
| `clearSelection()` / `getSelectedPoints()` / `getSelectedLinks()` | Clear selection or read selected annotations. |
| `refresh(options?)` | Re-evaluate task and group callbacks and redraw custom layers. Pass `{ tasks: true }` or `{ groups: true }` to limit the work, or `{}` for custom layers only. |
| `getVisibleGroups()` | Read on-screen rows in display order, including partially visible rows. |
| `getGroupBounds(id)` | Read a row's content offset, canvas Y and height in CSS pixels. Returns `null` for missing or filtered rows. |
| `getOverlappingTaskIds(id)` | Query loaded ranges in the same group, including those outside the viewport. Touching endpoints do not overlap. |
| `hitTestBatch([{ x, y }, ...])` | Resolve tasks at canvas points, returning a task or `null` for each point. |
| `batch(api => { ... })` | Group root API changes into one batch. |
| `getTaskOverlayAnchor(taskId)` | Get an anchor for a visible task, or `null`. |
| `openOverlay(input, payload?)` | Open a registered overlay; return its ID or `null`. |
| `updateOverlay(id, patch)` / `closeOverlay(id?, event?)` / `closeOverlays(event?)` | Manage overlays. |
| `getOpenOverlayIds()` | List open overlay IDs. |
| `on(event, listener)` / `once(event, listener)` | Subscribe; each returns an unsubscribe function. |
| `off(event, listener)` | Remove a particular listener. |
| `setTheme(id)` / `resize({ width?, height? })` | Switch theme or resize the stage. |
| `destroy()` | Release resources and unregister; idempotent. |

```ts
chart.options({ tasks: { height: 28, rowGap: 4 } })
const currentOptions = chart.options()
const viewport = chart.getViewport()
chart.setViewport({
  timeRange: { start: viewport.timeRange.start + 60_000, end: viewport.timeRange.end + 60_000 },
  mainScrollY: 24,
}, { source: 'toolbar' })
chart.setRange(start, end)

chart.focusOnTask('task-1', {
  vAlign: 'center', hAlign: 'center', select: true,
})
chart.expandGroup('team-a')
chart.collapseGroup('team-a')
chart.toggleGroup('team-a')
chart.setGroupExpanded('team-a', true)
chart.expandGroupBranch('team-a')
chart.collapseGroupBranch('team-a')

chart.selectTasks(['task-1'], { clearPrevious: true })
chart.selectPoints(['milestone'])
chart.unselectPoints(['milestone'])
chart.selectLinks(['dependency'])
chart.unselectLinks(['dependency'])
chart.selectAnnotations({ points: ['milestone'], links: ['dependency'] })
console.log(chart.getSelectedPoints(), chart.getSelectedLinks())
chart.clearSelection()

const hit = chart.hitTestBatch([{ x: 200, y: 120 }])[0]
chart.batch(api => {
  api.add({ tasks: [{ id: 'task-2', groupId: 'team-a', startTime: start, endTime: end }] })
  api.update({ tasks: [{ id: 'task-1', visible: false }] })
})
chart.refresh()
```

`focusOnTask` alignment values are `start`, `center`, `end`, or `none` for
both axes. Vertical alignment uses the task's own panel: grouped tasks use the
main panel's scrollable viewport; ungrouped tasks use the lower panel excluding
its header. The task row and row gap are aligned within that area, subject to
scroll limits. The other panel's scroll position is preserved. `hAlign: 'none'`
keeps the time range; `vAlign: 'none'` keeps vertical scroll positions.
`setViewport` clamps to each chart's time/scroll limits and emits
`ViewportChanged`. `setRange` is the efficient path for repeated panning; it
does not emit `RangeChanged` (that event is for user range gestures). The saved
mount/last `options()` patch is not rewritten by `setRange`; reapplying such
options can restore the range and scroll positions stored there.

History is on `chart.history`. Configure `options.history` with `enabled`,
`limit`, `capture` for user/API/external sources, optional `keyboard` shortcuts,
and `mergeWindowMs`. Query `state()` for `canUndo`, `canRedo`, `undoCount`,
`redoCount`, and `paused`.

```ts
chart.options({ history: { enabled: true, limit: 100 } })
chart.update({ tasks: [{ id: 'task-1', visible: false }] }, {
  history: 'record', label: 'Hide task',
})
if (chart.history.state().canUndo) chart.history.undo()
chart.history.redo()
chart.history.pause()
chart.update({ tasks: [{ id: 'task-1', visible: true }] })
chart.history.resume()
chart.history.clear()
```

The overlay registry includes `chart-context-menu`. The optional
`options.taskContextMenu` supplies an opt-in menu for tasks. Overlay anchors
are root/local/pointer/rect positions; placement, collision, dismissal, modal
and backdrop behavior belong to `TimelineOverlayProps`. For an overlay tied to
a task, get its current visible rectangle first.

```ts
const anchor = chart.getTaskOverlayAnchor('task-1')
if (anchor) {
  const id = chart.openOverlay('chart-context-menu', {
    id: 'task-actions',
    value: { taskId: 'task-1' },
    anchor,
    placement: 'bottom-start',
  })
  if (id) chart.updateOverlay(id, { placement: 'right-start' })
  console.log(chart.getOpenOverlayIds())
  chart.closeOverlay(id ?? undefined)
}
chart.closeOverlays()
```

## Options

`config.options` and `chart.options(patch)` use the public `TimelineOptions`
contract. Patches are deep partials. The top-level families are:

| Family | Configure |
| --- | --- |
| `locale`, `timezone` | Time-scale formatting. |
| `timeRange` | `min`/`max` overall limits and visible `start`/`end`. |
| `viewport` | Vertical scroll positions, `minDurationMs`/`maxDurationMs`, wheel zoom sensitivity and maximum step. |
| `groups` | Visibility, columns, full-width rows, order/filter, tree expansion/indentation, sorting, padding. |
| `tasks` | Order/filter, height, row gap, graphics, drag preview. |
| `taskGrouping` | Grouping of tasks by `taskGroupKey` or custom grouping rule. |
| `profiles` | Profile selectors/defaults for tasks, backgrounds, points, links. |
| `ungroupedPanel` | Enabled state, height, title, empty-area renderer. |
| `timeScale` | Enabled state, height, tick formats, preset, presentation, custom renderer. |
| `snap` | Time snap unit (`millisecond` through `year`) and step, or `null`. |
| `interaction` | Task, point, and link gesture maps. |
| `taskContextMenu` | Opt-in menu trigger, placement, dimensions, and items. |
| `history` | Undo/redo recording and shortcuts. |
| `tooltipDelay`, `tooltip` | Tooltip timing, trigger, positioning, description, background. |
| `clusterThresholdPx` | Dense-task clustering threshold. |
| `executor` | Update scheduling delays. |
| `scroll`, `resize` | Scrollbars, resize handles, visual renderer, live/lazy commits. |
| `grid` | Grid display configuration. |
| `selection`, `selectionScope`, `selectionHighlight` | Input selection rules, task/annotation coexistence, highlight. |
| `annotations` | Point/link visibility, ports, editing and route policy. |
| `rendering` | Task/text LOD, deferred text, viewport reuse, GPU instances. |

```ts
chart.options({
  locale: 'en-US',
  timezone: 'UTC',
  groups: {
    tree: { enabled: true, indent: 16 },
    columns: [{
      id: 'team',
      title: 'Team',
      data: group => group.id,
      width: 180,
      sortable: true,
    }],
  },
  tasks: { height: 30, rowGap: 3, dragPreview: 'task' },
  timeScale: { preset: 'bands' },
  snap: { scale: 'minute', step: 15 },
  tooltip: {
    enabled: true,
    describe: ({ task }) => ({ title: task.id, details: [String(task.startTime)] }),
  },
})
```

Group columns accept `data(group)`, `value(group)`, `sortable` (boolean,
`value` resolver, or comparator), `sortDefault`, `sortIndicator`, and
`presentation` for background, disclosure, hover, adornments, and meter.
`groups.sort`, `sortCycle`, `sortDefault` on a column, and
`onSortChange` control the sorting state; sibling groups sort independently.
`sortControls: 'buttons'` renders the configured variants in the Canvas header.
`sortControls: 'menu'` opens a Canvas menu with variant, direction, and reset actions.
Tab focuses the chart, arrow keys move between header controls and menu items,
Enter and Space activate the focused control, and Escape closes the menu.
`groups.tree` uses `parentId` and `expanded` from input groups.
`taskGrouping` is separate from the group tree.

Use `groups.rowPresentation` to display selected groups across the full width of
the left panel. The resolver receives the input `group`, `depth`, `hasChildren`,
and the current `expanded` state. Keep the resolver pure. Return `undefined` to
use the columns for that row, or pass `null` to `chart.options()` to clear the resolver.

```ts
chart.options({
  groups: {
    rowPresentation: ({ group, depth, hasChildren }) =>
      hasChildren && depth === 0
        ? { mode: 'full-width', label: group.id, background: '#EEF2F7' }
        : undefined,
  },
})
```

Full-width rows have a single label, a disclosure marker at the leading edge
when the group has children, and no interior column dividers or resize targets.
Group pointer events for a full-width row carry the first column as their
column context. For custom visuals, `content(context)` returns
`TimelineVisualPrimitive[]` within the supplied bounds after the marker and
indent. The primitives use chart coordinates, like group cell content.

`options.interaction` maps task drag actions `moveGroup`, `moveTime`,
`resizeStart`, `resizeEnd`; point drag actions `moveTime`, `moveGroup`,
`attachTask`; and link drag actions `reconnectFrom`, `reconnectTo`,
`moveRoutePoint`. Link click/keyboard maps add/remove route points. Gesture
entries declare `enabled`, buttons, modifiers and hit area. Data-level
`editable`/`selectable` and annotation-level options further restrict them.

`options.interaction.tasks.dragAppearance` sets the four task drag cursors and
the start/end handles. The optional `resolve({ task, group, hovered, modifiers })` returns one complete
`TimelineTaskDragAppearance` for that task or `undefined` to use the base set.
`group` is the current group data, or `null` for an ungrouped task. Handles can
draw colored lines or use `{ type: 'image', source }` with a Timeline image source.

```ts
chart.options({
  interaction: {
    tasks: {
      dragAppearance: {
        default: {
          cursors: {
            moveGroup: 'ns-resize', moveTime: 'grab',
            resizeStart: 'w-resize', resizeEnd: 'e-resize',
          },
          handles: {
            resizeStart: { type: 'lines', color: '#fff' },
            resizeEnd: { type: 'lines', color: '#a5f3fc' },
          },
        },
      },
    },
  },
})
```

Use `visible: hovered && (modifiers.altKey || modifiers.metaKey)` on each
handle to show it only while the pointer is over the task and a modifier is held.
Visibility affects drawing only. Timeline refreshes the selected task's appearance
on hover or modifier changes and freezes it for
the duration of a drag. Pass an updated `dragAppearance` option when a resolver's
external dependencies change. Set `dragAppearance: null` to restore the built-in
appearance.

`options.taskContextMenu` accepts `trigger: 'click' | 'contextmenu' | 'both'`,
`anchor: 'task' | 'pointer'`, placement/collision, and static or callback
`items`. Each item can have `onClick`, `closeOnClick` and action-list fields.
The callback receives the task, group, event, anchor, and a restricted chart
API:

```ts
chart.options({
  taskContextMenu: {
    enabled: true,
    trigger: 'contextmenu',
    items: ({ task, api }) => [{
      id: 'focus',
      label: 'Focus task',
      onClick: () => api.focusOnTask(task.id, {
        vAlign: 'center', hAlign: 'center', select: true,
      }),
    }],
  },
})
```

## Profiles and recipes

The standalone package accepts **recipe-based** task profiles. `taskProfiles`
requires `defaultProfileId` and a `profiles` record; optional
`resolveProfile(task)`, `taskProfileBy`/`resolveTaskProfile`, and
`options.profiles.tasks` select profiles. A task's `profile` or domain `kind`
can participate in selection. A profile has a required `recipe`, optional
`contract` (fast path, order, batching, dependency declarations),
`selectionHighlight`, and width-based `variants`. A variant has `name`,
optional width bounds/default flag, and its own recipe. Do not use the
internal schema/template profile contract with this standalone entrypoint.

Recipes contain `rects`, `stripes`, `borders`, `icons`, and `labels`.
Use `TimelineAssets.define()` to create a bundle of fills and icons and pass it
in the mount `assets` array. The `stripes` primitive accepts a bundle fill
reference for both repeating stripes and stretched gradients. The `icons`
primitive accepts a bundle icon reference or a registered asset ID.
Properties accept constants or callbacks over a context containing `item`,
`task`, `group`, geometry, chart helpers, style tokens, and `prepared`.
`defineTimelineTaskRecipe` types a one-time `prepare` result for each task:

```ts
import {
  defineTimelineTaskRecipe,
  type TimelineTaskProfilesOptions,
} from '@nova-lab/timeline'

type Group = { id: string; title: string }
type Task = {
  id: string
  groupId: string | null
  startTime: number
  endTime: number
  title: string
  progress: number
}

const recipe = defineTimelineTaskRecipe<Group, Task, { fill: string }>({
  prepare: ({ item }) => ({
    fill: item.progress >= 100 ? '#16a34a' : '#2563eb',
  }),
  rects: [{
    id: 'body',
    x: ctx => ctx.x,
    y: ctx => ctx.y,
    width: ctx => ctx.width,
    height: ctx => ctx.height,
    color: ctx => ctx.prepared.fill,
    radius: 4,
  }],
  labels: [{
    text: ctx => ctx.item.title,
    x: ctx => ctx.x + 6,
    y: ctx => ctx.y,
    width: ctx => Math.max(0, ctx.width - 12),
    height: ctx => ctx.height,
    color: '#fff',
    ellipsis: true,
  }],
})

const taskProfiles: TimelineTaskProfilesOptions<Group, Task> = {
  defaultProfileId: 'bar',
  profiles: { bar: { recipe } },
}
// Pass taskProfiles to TimelineChart.mount().
```

`visualProfiles` maps backgrounds, points, and links to recipes. A point
recipe controls shape (`circle`, `square`, `diamond`, `triangle`, icon,
custom asset), size, fill/stroke, label, handles and interaction. A link
recipe controls line style, dash/pattern, endpoint markers, routing, label,
handles and interaction. Backgrounds use a task-style rectangle recipe.

```ts
const chartWithProfiles = TimelineChart.mount<Group, Task>('#other-timeline', {
  id: 'profile-demo',
  data: {
    groups: [{ id: 'team-a', title: 'A' }],
    tasks: [{ id: 'task-a', groupId: 'team-a', startTime: start, endTime: end, title: 'Build', progress: 50 }],
    points: [{ id: 'gate', time: end, groupId: 'team-a', kind: 'gate' }],
  },
  taskProfiles,
  visualProfiles: {
    pointProfileBy: point => point.kind,
    pointProfiles: {
      gate: { shape: 'diamond', size: 12, fill: '#f97316', label: { text: point => point.label ?? '' } },
    },
    linkProfiles: {
      dependency: { stroke: '#334155', width: 2, markerEnd: 'arrow', routing: { type: 'orthogonal' } },
    },
  },
})
// chartWithProfiles.destroy() when this example is no longer needed.
```

Images/icons in recipes can use loaded `CanvasImageSource` values or Nova asset
references from `assets`. The consumer owns external image loading and any
resource it creates.

## Annotations and interactions

Enable point/link layers through `options.annotations`; control default
selectability/editability, port rules, visibility, and routing there. A point
can attach to a task or a time/group coordinate. A link can use auto, manual,
or hybrid `route` and may contain typed route points (time/group, offset,
canvas, or anchor). `TimelinePointEditable` can limit time/group/task movement
and constraints; `TimelineLinkEditable` can limit endpoint reconnect and route
editing. Task, group, point and recipe port rules accept side and
incoming/outgoing mode. Invalid ports can hide the link, fall back to nearest,
or warn.

```ts
chart.options({
  annotations: {
    enabled: true,
    points: { enabled: true, selectable: true },
    links: { enabled: true, selectable: true },
    routing: {
      mode: 'auto',
      pending: 'stale',
      hideDuringInteraction: false,
      viewportPaddingPx: 120,
      zoomBucketPx: 20,
    },
  },
  selectionScope: 'mixed',
})
chart.add({
  points: [{ id: 'review', time: start + 60_000, groupId: 'team-a', label: 'Review' }],
  links: [{
    id: 'review-link',
    from: { type: 'task', taskId: 'task-1', side: 'end' },
    to: { type: 'point', pointId: 'review' },
    route: { mode: 'auto', type: 'orthogonal' },
  }],
})
```

Point visibility is `anchor` or `geometry` (or a predicate); link visibility
is `both-endpoints`, `any-endpoint`, `connected`, or `geometry` (or a predicate).
`routing.mode` may be `auto`, `main-thread`, or `worker`; `pending` is
`stale` or `hide`. Route edits, reconnects, validation failures, and
selection changes have dedicated events below.

## Plugins

Pass plugins at mount time. Built-in factories are on `TimelineChart.plugins`:

| Factory | Capability |
| --- | --- |
| `annotations()` | Point/link drawing integration; data and options are still supplied through the chart. |
| `minimap(options?)` | Density/block overview, placement, range, viewport indicator and interactive navigation. |
| `markers(options?)` | Lines, ranges, relative intervals, today marker, labels, controlled/default/persisted state. |
| `createMarkersController(initial?)` | Imperative marker state and create mode. |
| `linkCreate(options?)` | Pointer-based link creation through ports, validation and commit callbacks. |
| `createLinkCreateController(options?)` | Enable/disable link-creation mode. |
| `marqueeSelection(options?)` | Drag rectangle task selection. |
| `createMarqueeSelectionController(options?)` | Enable/disable rectangle selection. |

```ts
const markers = TimelineChart.plugins.createMarkersController()
markers.addLine({ time: start, label: 'Start', color: '#ef4444' })
markers.addRange({ startTime: start, endTime: end, label: 'Window' })
markers.addToday({ label: 'Today' })
markers.get('marker-id')
markers.all()
markers.update('marker-id', { label: 'Updated' })
markers.remove('marker-id')
markers.replace([{ kind: 'line', time: start }])
markers.startCreate({ kind: 'line' })
markers.cancelCreate()
markers.clear()

const linkMode = TimelineChart.plugins.createLinkCreateController({ enabled: false })
linkMode.activate()
linkMode.deactivate()
linkMode.toggle()
linkMode.setEnabled(true)
linkMode.cancel()

const marqueeMode = TimelineChart.plugins.createMarqueeSelectionController({
  onSelectionComplete: ids => console.log(ids),
})
marqueeMode.activate()
marqueeMode.deactivate()
marqueeMode.toggle()
marqueeMode.setEnabled(true)

const minimap = TimelineChart.plugins.minimap({
  placement: 'right',
  width: 96,
  mode: 'density',
  range: { mode: 'viewport-context', viewportMultiplier: 3 },
})
const markerPlugin = TimelineChart.plugins.markers({
  controller: markers,
  onChange: next => console.log(next),
  labels: { mode: 'adaptive' },
})
const linkPlugin = TimelineChart.plugins.linkCreate({
  controller: linkMode,
  direction: 'any',
  commit: 'api',
})
const marqueePlugin = TimelineChart.plugins.marqueeSelection({
  controller: marqueeMode,
  mode: 'replace',
  hitMode: 'intersect',
})
markerPlugin.updateOptions({ controller: markers, labels: { mode: 'hover-only' } })
linkPlugin.updateOptions({ controller: linkMode, commit: 'event' })
marqueePlugin.updateOptions({ controller: marqueeMode, mode: 'append' })

// Pass [TimelineChart.plugins.annotations(), minimap, markerPlugin,
//       linkPlugin, marqueePlugin] as mount config.plugins.
// Built-in annotation drawing is also part of the chart's annotation layer.
```

`markers` accepts `value` (controlled), `defaultValue`, `controller`,
`onChange`, `persistence.read/write`, creation modifier/button, today update
interval, label mode, placement/layers, closable settings, and `beforeCreate`.
The controller's `add` returns the generated ID; use it for later `get`,
`update`, and `remove`. `linkCreate` accepts direction, `commit: 'api' |
'event'`, `createLink`, `validate`, `onCreate`, `onCancel`, style and overlay
renderer. `marqueeSelection` accepts mode, hit mode, minimum drag distance,
style, layer, once and completion callback. The link and marquee factories
return plugins with `updateOptions`. Minimap supports `full`, `data`,
`context`, and `viewport-context` range modes, as well as colors and
interactivity settings.

Custom plugins use the schema-free public `TimelinePlugin`:
`setup` receives `root`, a command registry, `pointFromEvent` and
`invalidate`; return a cleanup function. Avoid private plugin parts,
gestures, layers, or store fields from `src/features/plugins`.

```ts
import type { TimelinePlugin } from '@nova-lab/timeline'

let jumpToStartNow: (() => void) | undefined
const jumpToStart: TimelinePlugin = {
  id: 'jump-to-start',
  setup(ctx) {
    const removeCommand = ctx.commands.add('jump-to-start', () => {
      const { min, max } = ctx.root.options().timeRange
      ctx.root.setRange(min, Math.min(max, min + 3_600_000))
      ctx.invalidate('range')
    })
    jumpToStartNow = () => ctx.commands.run('jump-to-start', undefined)
    return () => {
      jumpToStartNow = undefined
      removeCommand()
    }
  },
}
// Pass [jumpToStart] to mount; then call jumpToStartNow?.() from your toolbar.
```

## Events

`on`/`once` are typed by `TimelineEventPayloads<G,T>` and return cleanup
functions. `off` removes a matching listener. Use enum members rather than
hand-written event strings.

| Family | `TimelineEvents` members |
| --- | --- |
| General pointer | `Click`, `DoubleClick`, `ContextMenu`, `MouseUp`, `MouseDown`, `MouseMove`, `MouseOver`, `MouseOut`. |
| Group column | `GroupColumnResizeStart`, `GroupColumnResizeMove`, `GroupColumnResizeEnd`. |
| Ungrouped panel | `UngroupedPanelResizeStart`, `UngroupedPanelResizeMove`, `UngroupedPanelResizeEnd`. |
| Task drag | `BeforeTaskDragStart`, `TaskDragStart`, `BeforeTaskDragMove`, `TaskDragMove`, `BeforeTaskDragEnd`, `TaskDragEnd`, `TaskDragCancelled`. |
| Point input/edit | `PointClick`, `PointDoubleClick`, `PointContextMenu`, `PointMouseEnter`, `PointMouseLeave`, `BeforePointDragStart`, `PointDragStart`, `PointDragMove`, `BeforePointDragEnd`, `PointDragEnd`, `PointDragCancel`. |
| Link input/reconnect | `LinkClick`, `LinkDoubleClick`, `LinkContextMenu`, `LinkMouseEnter`, `LinkMouseLeave`, `BeforeLinkReconnectStart`, `LinkReconnectStart`, `LinkReconnectMove`, `BeforeLinkReconnectEnd`, `LinkReconnectEnd`, `LinkReconnectCancel`. |
| Link route edit | `BeforeLinkRouteEditStart`, `LinkRouteEditStart`, `LinkRoutePointAdd`, `LinkRoutePointMove`, `LinkRoutePointRemove`, `BeforeLinkRouteEditEnd`, `LinkRouteEditEnd`, `LinkRouteEditCancel`, `LinkRouteReset`. |
| Selection/validation | `SelectionChanged`, `PointSelectionChanged`, `LinkSelectionChanged`, `AnnotationSelectionChanged`, `PortValidationFailed`, `LinkValidationFailed`, `AnnotationEditRejected`. |
| Viewport | `RangeChanged`, `ViewportChanged`, `ScrollMainPanel`, `ScrollUngroupedPanel`. |
| State/history | `DataChanged`, `OptionsChanged`, `HistoryChanged`, `HistoryCommit`, `HistoryUndo`, `HistoryRedo`, `HistoryClear`. |

The `Before...` payloads expose the interaction before commit; drag payloads
include the browser event and relevant task/point/link state. Annotation
events include the interacted entity and route/port context. History events
include transaction/state information. `RangeChanged` reports user
range changes; `ViewportChanged` reports both user and API changes with
`previous`, `current`, `changed` axes, `origin` (`user`, `api`, `sync`),
and optional `source`.

```ts
const listener = (payload: { current: { timeRange: { start: number; end: number } } }) => {
  console.log(payload.current.timeRange)
}
chart.on(TimelineEvents.ViewportChanged, listener)
chart.once(TimelineEvents.HistoryUndo, payload => console.log(payload))
chart.off(TimelineEvents.ViewportChanged, listener)
```

## Link multiple viewports

`TimelineChart.linkViewports([a, b, ...], options)` requires at least two
distinct live handles. The default links time center and duration from any
chart; `direction: { leader }` makes one chart authoritative.
`time.position` is `same-center`, `keep-offset`, or `independent`;
`time.zoom` is `same-duration`, `relative`, or `independent`.
`vertical` is `independent` or `same-pixels` (suitable for charts with
comparable row layouts). At least one axis must be linked.
The following assumes `overview` and `detail` are two mounted handles.

```ts
const connection = TimelineChart.linkViewports([overview, detail], {
  direction: { leader: overview },
  time: { position: 'keep-offset', zoom: 'independent' },
  vertical: 'independent',
})
connection.pause()
connection.resume()
connection.dispose() // Before destroying either chart.
```

`keep-offset` preserves the centers' initial difference in milliseconds;
manual movement of a follower updates that offset. Bounds may clamp a
follower and establish a new effective offset. `relative` zoom copies the
change ratio, while `same-duration` copies the resulting window duration.
Initial linking aligns followers for `same-center`, `same-duration`, or
`same-pixels`. The connection is caller-owned: dispose it before destroying
any linked chart. For custom synchronization, use `ViewportChanged` and
`setViewport(..., { source })`, and guard bidirectional listeners against
echoes. `setRange` does not emit `RangeChanged`, so a user-only range listener
can forward it without an event loop.

## Visual customization and rendering

`timeScale.preset` selects one of four built-in styles.

| Preset | Appearance and use |
| --- | --- |
| `calendar` (default) | Two rows of calendar cells. Use it for day-based planning with highlighted weekends. |
| `ticks` | A ruler with long major marks and short minor marks. Use it for intraday schedules. |
| `bands` | Two rows of colored periods. Use it for shifts or other intervals on the calendar. |
| `minimal` | A single row of primary labels with a thin baseline. Use it for longer plans and compact charts. |

`timeScale.format[]` selects tick granularity and Intl formats.
`timeScale.presentation` controls colors and fonts. Set `majorBackground` for
the calendar header and `weekendBackground` for distinguishable Saturday and
Sunday cells in the chart's time zone. To show labels on the minor ruler marks,
set `showMinorLabels: true`.

In `bands`, `bandColors` repeats across the major periods. An empty palette
disables automatic coloring. Explicit `bandRanges` replace the repeated palette
when the list is nonempty. Each range has an inclusive `start` and an exclusive
`end` in epoch milliseconds, plus a `color` and an optional `label`. Ranges
can touch at their boundaries and must be disjoint. Gaps have no band tint.
If a label is omitted, Timeline shows the interval's times in the chart's
time zone. Bands stay anchored to their timestamps when the viewport moves.

`timeScale.render(context)` can return
an array of public `TimelineVisualPrimitive` values (rect, border, circle,
line, text, image), or `null` for the built-in view.

Explicit `timeScale.zoomLevels` can use a `millisecond` step unit. Each
`major` or `minor` line can also set `labelTemplate`, for example
`{day} {month:short} · {time}`. Templates render with the chart locale and
time zone. An empty template hides the label. Omit `labelTemplate` to use the
line's `format` options. Consumers can use `createTimelineTimeScaleLabelFormatter`
to preview the same labels.
Set `zoomLevels[i].preset` to choose a different style for that level. Its
`presentation` overrides individual fields of the chart's presentation,
which in turn overrides the theme. The body grid follows the tick plan.

```json
{
  "timeScale": {
    "preset": "bands",
    "presentation": {
      "bandRanges": [
        { "start": 1795759200000, "end": 1795788000000, "color": "#458df637", "label": "Morning shift" }
      ]
    }
  }
}
```

`scroll.render(context)` uses the same primitive array for custom scrollbars.
The context includes scrollbar part (`horizontal`, `mainVertical`,
`ungroupedVertical`), track/thumb rectangles, scroll values, hover/drag
state, resize edges and opacity. Timeline still owns hit testing and
scrolling. `scroll.resize` enables handles; `scroll.appearance` controls
idle/active track and thumb opacity. `ungroupedPanel.emptyArea(context)`
customizes the empty area's visual, clipped to that area.

Set `ungroupedPanel.headerHeight` to reserve space above the first unassigned
task (28 CSS pixels by default, zero allowed). Enable `showGrid` on that panel
to extend vertical lines below the header. Its optional `background` callback
receives the clipped body area, title, scroll offset, task height and
`hasSelectedTask`. The latter flag is also available on `visuals.groupColumn`.
Use the selection targets `group` and `group-header` with `clear-all` to clear
selection on column clicks. Interactive header controls retain their own actions.

To restore the top row after data is ready, save the first visible row ID and
its clipped distance. Recalculate the offset after a sort or size change.

```ts
const first = chart.getVisibleGroups()[0]
const anchor = first && { id: first.id, clipped: chart.getViewport().mainScrollY - first.offsetY }
// After restoring data and layout
const row = anchor && chart.getGroupBounds(anchor.id)
if (row) chart.setViewport({ mainScrollY: row.offsetY + anchor.clipped })
```

Recipe callbacks can use `ctx.api.hasTaskOverlap(ctx.item.id)` for a boolean
or `ctx.api.getOverlappingTaskIds(ctx.item.id)` for neighbours. Both work with
`allowOverlap` enabled. The layout flag `isOverlapped` and the visual stacking
order keep their existing meaning. Read `ctx.api.taskHeight`, `ctx.height`
and `ctx.group?.height` for the configured, rendered and row heights.
Recipe labels and icons accept `opacity` from 0 to 1, including a callback.
For example, use `opacity: ctx => matches(ctx.item) ? 1 : 0.25`.
Pass concrete CSS colors such as `oklch(62% 0.2 240)` or `rebeccapurple`.
Resolve DOM-dependent values such as `var(--accent)` before passing them to Nova.

The built-in scrollbars also accept `scroll.appearance.thumbFill` (a color or
`{ type: 'linear-gradient', from, to, angle }`), `trackColor`, `radius`, and
`thickness` (8–32 pixels, default 12). Thickness affects the drawing and the
pointer hit area. Set idle track and thumb opacity to zero to hide the visuals
at rest. Hovering the thumb or scrolling reveals them. A custom `scroll.render`
owns the paint and can use the computed rectangles and opacity in its context.

```ts
chart.options({
  timeScale: {
    preset: 'ticks',
    render: ctx => [{
      type: 'rect', x: 0, y: 0, width: ctx.width, height: ctx.height,
      color: '#f8fafc',
    }],
  },
  scroll: {
    appearance: { trackVisible: true, idleThumbOpacity: 0.5 },
    resize: { horizontal: { start: true, end: true } },
  },
  ungroupedPanel: {
    emptyArea: ctx => [{
      type: 'rect',
      x: ctx.area.x, y: ctx.area.y,
      width: ctx.area.width, height: ctx.area.height,
      color: '#f1f5f9',
    }],
  },
})
```

`tasks.dragPreview: 'task'` draws the selected task via its recipe while
leaving a dashed source outline; `'shadow'` uses the simpler preview.
`viewport.zoom.wheelSensitivity` changes the normalized wheel zoom rate and
`maxStep` caps a single event. At a date boundary, Timeline shifts the zoomed
window as a whole to keep its requested duration within the available range.
`tooltip.describe({ task, group })` returns a
title and detail strings; `tooltip.background` sets its fill. `hideDelay`,
`trigger`, `position`, `placement` and `followCursor` control behavior.

`rendering.taskTextVisible`, `taskText` (always/LOD, width/height limits,
budget and raster controls), `textModes` (per-zone `auto`/atlas/MSDF),
`textDeferred` (`text-off` or `body-only` during interaction) and
`trustedBodyOnlyVisibleFastPath` control text cost. `taskDensityLod` merges
small dense tasks into render-only rectangles. `viewportReuse` reuses
eligible task plans while panning; `gpuTaskInstances` moves supported
compiled recipes to GPU instances.
These are opt-in rendering choices with recipe/renderer constraints; they do
not change the data API. Performance and visual correctness should be
measured against your scene before enabling them.

To hide task labels only while wheel/pinch zoom is active, opt in with
`rendering: { textDeferred: { enabled: true, mode: 'text-off', trigger: 'zoom', idleMs: 120 } }`.
Labels from schema and compiled recipes return after the last zoom event.
Group columns and the time scale remain visible. Omitting `trigger` retains
viewport-wide deferral (range changes and scrolling); deferral stays disabled
by default. Disabling it restores labels immediately; destroy clears its idle timer.

The recipes above are self-contained examples of profiles, annotations, themes and controls. The npm archive contains `LICENSE`, this guide, the ESM bundle and the complete TypeScript declarations. Runnable demonstrations are maintained in Nova Demo outside this package; the package has no `examples` directory or bundled demonstration data.

Visible data extraction, overlap ordering, density LOD and batch hit-testing use JavaScript. No native binaries or extra runtime loaders are required. Batch hit-testing applies the same lookup as an individual pointer query to every input point; coordinates are relative to the chart.

## Lifecycle and ownership

`destroy()` is idempotent. It releases the chart-owned stage, canvas
drawing buffer, observer, listeners, Nova app and registry entries.
`TimelineChart.unmount(id)` uses the same teardown. Dispose your own event
subscriptions and viewport connections first; dispose linked connections
before their handles. Controller instances and externally loaded images are
consumer-owned. Calls on a destroyed handle are guarded. Use
`resize({ width, height })` after host layout changes when an automatic
observer cannot infer the intended dimensions.

The package is authored by Egor Kozelskij and licensed under Apache-2.0.
The public contract is available through the root ESM export and its bundled TypeScript declarations. Use the complete reference below without importing source or internal modules.


## Using the recipes

Examples that call an existing handle assume the earlier mount is still alive. Run alternative mount examples independently, or destroy the previous instance before reusing its host. Attach the shown `destroy` callback to your application teardown rather than invoking it immediately after mount. Callback examples remain host-owned; wire them to your data loading and persistence code.
