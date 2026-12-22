---
description: "@nova-lab/timeline 2.3.0-dev.66. События и параметры обработчиков."
---

# Timeline · События и параметры обработчиков

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

Импортируйте типы через `import type`. Внутренние имена раскрыты в [пояснениях](./helpers).

## InputEventKind

Из `@nova-lab/timeline`.

```ts
export type InputEventKind = 'click' | 'context' | 'dblclick' | 'mousedown' | 'mouseup';
```

## KeyMod

Из `@nova-lab/timeline`.

```ts
export type KeyMod = 'single' | 'Ctrl' | 'Meta' | 'Shift' | 'Alt' | 'Fn';
```

## TimelineChartEventListener

Из `@nova-lab/timeline`.

```ts
export type TimelineChartEventListener<G extends TimelineGroupInput, T extends TimelineTaskInput, K extends keyof TimelineEventPayloads<G, T>> = (payload: TimelineEventPayloads<G, T>[K]) => void;
```

## TimelineEventPayloads

Из `@nova-lab/timeline`.

```ts
export type TimelineEventPayloads<G extends TimelineGroupInput, T extends TimelineTaskInput> = {
    click: TimelineMouseEvent<G, T>;
    dblclick: TimelineMouseEvent<G, T>;
    context: TimelineMouseEvent<G, T>;
    mouseup: TimelineMouseEvent<G, T>;
    mousedown: TimelineMouseEvent<G, T>;
    mousemove: TimelineMouseEvent<G, T>;
    mouseover: TimelineMouseEvent<G, T>;
    mouseout: TimelineMouseEvent<G, T>;
    'group.resize_start': {
        event: MouseEvent;
        column: TimelineGroupColumnDescriptor<G, T>;
        width: number;
    };
    'group.resize_move': {
        event: MouseEvent;
        column: TimelineGroupColumnDescriptor<G, T>;
        width: number;
    };
    'group.resize_end': {
        event: MouseEvent;
        column: TimelineGroupColumnDescriptor<G, T>;
        width: number;
    };
    'ungrouped.resize_start': {
        event: MouseEvent;
        height: number;
    };
    'ungrouped.resize_move': {
        event: MouseEvent;
        height: number;
    };
    'ungrouped.resize_end': {
        event: MouseEvent;
        height: number;
    };
    'task.b.dragStart': {
        event: MouseEvent;
        task: TimelineTask<G, T>;
        shadow: TaskShadow<G, T> | null;
    };
    'task.dragStart': {
        event: MouseEvent;
        task: TimelineTask<G, T>;
        shadow: TaskShadow<G, T> | null;
    };
    'task.b.dragMove': {
        event: MouseEvent;
        task: TimelineTask<G, T> | null;
        shadow: TaskShadow<G, T>;
    };
    'task.dragMove': {
        event: MouseEvent;
        task: TimelineTask<G, T>;
        shadow: TaskShadow<G, T>;
    };
    'task.b.dragEnd': {
        event: MouseEvent;
        task: TimelineTask<G, T>;
        shadow: TaskShadow<G, T>;
    };
    'task.dragEnd': {
        event: MouseEvent;
        task: TimelineTask<G, T>;
        shadow: TaskShadow<G, T>;
    };
    'task.cancelled': {
        event: KeyboardEvent | MouseEvent;
        task?: TimelineTask<G, T>;
    };
    'point.click': TimelinePointEventPayload;
    'point.dblclick': TimelinePointEventPayload;
    'point.context': TimelinePointEventPayload;
    'point.mouseenter': TimelinePointEventPayload;
    'point.mouseleave': TimelinePointEventPayload;
    'point.b.dragStart': TimelinePointDragPayload;
    'point.dragStart': TimelinePointDragPayload;
    'point.dragMove': TimelinePointDragPayload;
    'point.b.dragEnd': TimelinePointDragPayload;
    'point.dragEnd': TimelinePointDragPayload;
    'point.dragCancel': TimelinePointDragPayload;
    'link.click': TimelineLinkEventPayload;
    'link.dblclick': TimelineLinkEventPayload;
    'link.context': TimelineLinkEventPayload;
    'link.mouseenter': TimelineLinkEventPayload;
    'link.mouseleave': TimelineLinkEventPayload;
    'link.b.reconnectStart': TimelineLinkReconnectPayload;
    'link.reconnectStart': TimelineLinkReconnectPayload;
    'link.reconnectMove': TimelineLinkReconnectPayload;
    'link.b.reconnectEnd': TimelineLinkReconnectPayload;
    'link.reconnectEnd': TimelineLinkReconnectPayload;
    'link.reconnectCancel': TimelineLinkReconnectPayload;
    'link.b.routeEditStart': TimelineLinkRouteEditPayload;
    'link.routeEditStart': TimelineLinkRouteEditPayload;
    'link.routePointAdd': TimelineLinkRouteEditPayload;
    'link.routePointMove': TimelineLinkRouteEditPayload;
    'link.routePointRemove': TimelineLinkRouteEditPayload;
    'link.b.routeEditEnd': TimelineLinkRouteEditPayload;
    'link.routeEditEnd': TimelineLinkRouteEditPayload;
    'link.routeEditCancel': TimelineLinkRouteEditPayload;
    'link.routeReset': TimelineLinkRouteEditPayload;
    'selection.changed': TimelineSelectionChangedPayload;
    'point.selection': TimelineAnnotationSelectionChangedPayload;
    'link.selection': TimelineAnnotationSelectionChangedPayload;
    'annotation.selection': TimelineAnnotationSelectionChangedPayload;
    'port.validationFailed': TimelineAnnotationValidationPayload;
    'link.validationFailed': TimelineAnnotationValidationPayload;
    'annotation.editRejected': TimelineAnnotationValidationPayload;
    'time.range': {
        event?: Event;
        start: number;
        end: number;
    };
    'viewport.changed': {
        previous: TimelineViewportState;
        current: TimelineViewportState;
        changed: ReadonlyArray<'timeRange' | 'mainScrollY' | 'ungroupedScrollY'>;
        origin: 'user' | 'api' | 'sync';
        source?: string;
    };
    'main.scroll': {
        event?: Event;
        y: number;
    };
    'ungrouped.scroll': {
        event: Event;
        y: number;
    };
    'data.changed': {};
    'data.opts': {};
    'history.changed': TimelineHistoryEventPayload<G, T>;
    'history.commit': TimelineHistoryEventPayload<G, T>;
    'history.undo': TimelineHistoryEventPayload<G, T>;
    'history.redo': TimelineHistoryEventPayload<G, T>;
    'history.clear': TimelineHistoryEventPayload<G, T>;
};
```

## TimelineEvents

Из `@nova-lab/timeline`.

```ts
export declare enum TimelineEvents {
    Click = "click",
    DoubleClick = "dblclick",
    ContextMenu = "context",
    MouseUp = "mouseup",
    MouseDown = "mousedown",
    MouseMove = "mousemove",
    MouseOver = "mouseover",
    MouseOut = "mouseout",
    GroupColumnResizeStart = "group.resize_start",
    GroupColumnResizeMove = "group.resize_move",
    GroupColumnResizeEnd = "group.resize_end",
    UngroupedPanelResizeStart = "ungrouped.resize_start",
    UngroupedPanelResizeMove = "ungrouped.resize_move",
    UngroupedPanelResizeEnd = "ungrouped.resize_end",
    BeforeTaskDragStart = "task.b.dragStart",
    TaskDragStart = "task.dragStart",
    BeforeTaskDragMove = "task.b.dragMove",
    TaskDragMove = "task.dragMove",
    BeforeTaskDragEnd = "task.b.dragEnd",
    TaskDragEnd = "task.dragEnd",
    TaskDragCancelled = "task.cancelled",
    PointClick = "point.click",
    PointDoubleClick = "point.dblclick",
    PointContextMenu = "point.context",
    PointMouseEnter = "point.mouseenter",
    PointMouseLeave = "point.mouseleave",
    BeforePointDragStart = "point.b.dragStart",
    PointDragStart = "point.dragStart",
    PointDragMove = "point.dragMove",
    BeforePointDragEnd = "point.b.dragEnd",
    PointDragEnd = "point.dragEnd",
    PointDragCancel = "point.dragCancel",
    LinkClick = "link.click",
    LinkDoubleClick = "link.dblclick",
    LinkContextMenu = "link.context",
    LinkMouseEnter = "link.mouseenter",
    LinkMouseLeave = "link.mouseleave",
    BeforeLinkReconnectStart = "link.b.reconnectStart",
    LinkReconnectStart = "link.reconnectStart",
    LinkReconnectMove = "link.reconnectMove",
    BeforeLinkReconnectEnd = "link.b.reconnectEnd",
    LinkReconnectEnd = "link.reconnectEnd",
    LinkReconnectCancel = "link.reconnectCancel",
    BeforeLinkRouteEditStart = "link.b.routeEditStart",
    LinkRouteEditStart = "link.routeEditStart",
    LinkRoutePointAdd = "link.routePointAdd",
    LinkRoutePointMove = "link.routePointMove",
    LinkRoutePointRemove = "link.routePointRemove",
    BeforeLinkRouteEditEnd = "link.b.routeEditEnd",
    LinkRouteEditEnd = "link.routeEditEnd",
    LinkRouteEditCancel = "link.routeEditCancel",
    LinkRouteReset = "link.routeReset",
    SelectionChanged = "selection.changed",
    PointSelectionChanged = "point.selection",
    LinkSelectionChanged = "link.selection",
    AnnotationSelectionChanged = "annotation.selection",
    PortValidationFailed = "port.validationFailed",
    LinkValidationFailed = "link.validationFailed",
    AnnotationEditRejected = "annotation.editRejected",
    RangeChanged = "time.range",
    ViewportChanged = "viewport.changed",
    ScrollMainPanel = "main.scroll",
    ScrollUngroupedPanel = "ungrouped.scroll",
    DataChanged = "data.changed",
    OptionsChanged = "data.opts",
    HistoryChanged = "history.changed",
    HistoryCommit = "history.commit",
    HistoryUndo = "history.undo",
    HistoryRedo = "history.redo",
    HistoryClear = "history.clear"
}
```

## TimelineHistoryEventPayload

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryEventPayload<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> extends TimelineHistoryState {
    event?: Event;
    transaction?: TimelineHistoryTransaction<G, T>;
}
```

## TimelineMouseEvent

Из `@nova-lab/timeline`.

```ts
export type TimelineMouseEvent<G extends TimelineGroupInput, T extends TimelineTaskInput> = {
    area: 'task';
    event: MouseEvent;
    task: T;
    group: G | null;
} | {
    area: 'background';
    event: MouseEvent;
    task: T;
    group: G | null;
} | {
    area: 'task-group';
    event: MouseEvent;
    task: T;
    group: G | null;
} | {
    area: 'group';
    event: MouseEvent;
    group: G;
    column: TimelineGroupColumnDescriptor<G, T>;
} | {
    area: 'group-header';
    event: MouseEvent;
    column: TimelineGroupColumnDescriptor<G, T>;
} | {
    area: 'chart';
    event: MouseEvent;
} | {
    area: 'ungrouped';
    event: MouseEvent;
};
```
