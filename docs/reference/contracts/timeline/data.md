---
description: "@nova-lab/timeline 2.3.0-dev.66. Данные, связи, группы и выделение."
---

# Timeline · Данные, связи, группы и выделение

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

Импортируйте типы через `import type`. Внутренние имена раскрыты в [пояснениях](./helpers).

## SelectionConfig

Из `@nova-lab/timeline`.

```ts
export interface SelectionConfig {
    enabled: boolean;
    mode: Array<KeyMod>;
    trigger: Array<InputEventKind>;
    target: Array<SelectionTarget>;
    handler: Array<SelectOp>;
}
```

## SelectionTarget

Из `@nova-lab/timeline`.

```ts
export type SelectionTarget = 'chart' | 'task' | 'point' | 'link' | 'group' | 'group-header';
```

## SelectOp

Из `@nova-lab/timeline`.

```ts
export type SelectOp = 'none' | 'toggle' | 'select' | 'deselect' | 'select-only' | 'clear-all' | 'select-all' | 'select-others' | 'select-outside-only';
```

## TaskGroupingCustom

Из `@nova-lab/timeline`.

```ts
export type TaskGroupingCustom<T extends TimelineTaskInput> = Record<string, unknown> | ((ctx: TaskGroupingCustomContext<T>) => Record<string, unknown>);
```

## TaskGroupingCustomContext

Из `@nova-lab/timeline`.

```ts
export interface TaskGroupingCustomContext<T extends TimelineTaskInput> {
    compositeKey: string;
    groupId: TimelineChartEntityID | null;
    children: Array<T>;
}
```

## TaskGroupingOptions

Из `@nova-lab/timeline`.

```ts
export interface TaskGroupingOptions<T extends TimelineTaskInput> {
    enabled: boolean;
    getGroupKey?: (task: T) => string | null;
    minTasksInGroup?: number;
    custom?: TaskGroupingCustom<T>;
}
```

## TaskShadow

Из `@nova-lab/timeline`.

```ts
export interface TaskShadow<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineContext<G, T> {
    group?: TimelineGroup<G, T> | null;
    task: TimelineTask<G, T>;
    x: number;
    y: number;
    dragOffsetX: number;
    dragOffsetY: number;
    startTime: number;
    endTime: number;
    width: number;
    height: number;
    isMeta: boolean;
    mode: 'start-time' | 'end-time' | 'full';
}
```

## TaskShadowMode

Из `@nova-lab/timeline`.

```ts
export type TaskShadowMode = 'start-time' | 'end-time' | 'full';
```

## TimelineAnchorInput

Из `@nova-lab/timeline`.

```ts
export type TimelineAnchorInput = {
    type: 'task';
    taskId: string;
    side?: 'start' | 'end' | 'center';
    y?: 'top' | 'middle' | 'bottom';
    port?: TimelineAnchorPort;
    portId?: string;
} | {
    type: 'background';
    backgroundId: string;
    side?: 'start' | 'end' | 'center';
    y?: 'top' | 'middle' | 'bottom';
    port?: TimelineAnchorPort;
    portId?: string;
} | {
    type: 'point';
    pointId: string;
    port?: TimelineAnchorPort;
    portId?: string;
} | {
    type: 'time';
    time: number;
    groupId?: TimelineChartEntityID | null;
    y?: number;
    port?: TimelineAnchorPort;
    portId?: string;
};
```

## TimelineAnchorPort

Из `@nova-lab/timeline`.

```ts
export type TimelineAnchorPort = 'top' | 'right' | 'bottom' | 'left' | 'start' | 'end';
```

## TimelineAnnotationLinkVisibilityContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineAnnotationLinkVisibilityContext<L extends TimelineLinkInput = TimelineLinkInput> {
    link: L;
    from: {
        x: number;
        y: number;
        visible: boolean;
    };
    to: {
        x: number;
        y: number;
        visible: boolean;
    };
    route: Array<{
        x: number;
        y: number;
    }>;
    endpointVisible: boolean;
    geometryVisible: boolean;
    viewport: TimelineAnnotationViewport;
}
```

## TimelineAnnotationPointVisibilityContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineAnnotationPointVisibilityContext<P extends TimelinePointInput = TimelinePointInput> {
    point: P;
    anchor: {
        x: number;
        y: number;
    };
    anchorVisible: boolean;
    geometryVisible: boolean;
    viewport: TimelineAnnotationViewport;
}
```

## TimelineAnnotationSelectionScope

Из `@nova-lab/timeline`.

```ts
export type TimelineAnnotationSelectionScope = 'exclusive' | 'mixed';
```

## TimelineClusterHit

Из `@nova-lab/timeline`.

```ts
export interface TimelineClusterHit<T extends TimelineTaskInput = TimelineTaskInput> {
    id: string;
    items: ReadonlyArray<T>;
    panel: 'main' | 'ungrouped';
    bounds: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
}
```

## TimelineGpuTaskInstancesMode

Из `@nova-lab/timeline`.

```ts
export type TimelineGpuTaskInstancesMode = 'test-segments';
```

## TimelineGpuTaskInstancesOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineGpuTaskInstancesOptions {
    enabled?: boolean;
    mode?: TimelineGpuTaskInstancesMode;
    shaderCulling?: boolean;
    stripes?: boolean;
    icons?: boolean;
    text?: boolean;
}
```

## TimelineGroup

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroup<G extends TimelineGroupInput, T extends TimelineTaskInput> extends IndexCollectionEntity<TimelineChartEntityID>, TimelineContext<G, T> {
    item: G | null;
    parentId: TimelineChartEntityID | null;
    depth: number;
    hasChildren: boolean;
    expanded: boolean;
    childrenCount: number;
    preorderIndex: number;
    subtreeEndIndex: number;
    offsetX: number;
    offsetY: number;
    offsetYExpanded: number;
    x: number;
    y: number;
    height: number;
    width: number;
    allowOverlap: boolean;
    innerHeight: number;
    rowsHeight: number;
    isSelected: boolean;
    isHovered: boolean;
}
```

## TimelineGroupBounds

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupBounds {
    readonly id: string;
    /** Absolute offset in group content and Y relative to the canvas, in CSS pixels. */
    readonly offsetY: number;
    readonly y: number;
    readonly height: number;
}
```

## TimelineGroupCellContentContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupCellContentContext<G extends TimelineGroupInput> extends TimelineVisualRect {
    group: G;
    data: string;
    color: string;
    selected: boolean;
    hovered: boolean;
}
```

## TimelineGroupColumnInput

Из `@nova-lab/timeline`.

`InternalGroupColumnInput` → [`GroupColumnInput`](./helpers#groupcolumninput)

```ts
export type TimelineGroupColumnInput<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<InternalGroupColumnInput<G, T>, 'template' | 'headerTemplate' | 'sortIndicator'> & {
    sortIndicator?: false | TimelineGroupSortIndicatorOptions;
};
```

## TimelineGroupColumnSortCompare

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupColumnSortCompare<G extends TimelineGroupInput> = (a: G, b: G, direction: TimelineGroupSortDirection) => number;
```

## TimelineGroupColumnSortContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupColumnSortContext {
    sortable: boolean;
    active: boolean;
    hovered: boolean;
    direction: TimelineGroupSortDirection | null;
    nextDirection: TimelineGroupSortDirection | null;
    variantId: string | null;
    toggle: (variantId?: string) => void;
    set: (direction: TimelineGroupSortDirection | null, variantId?: string) => void;
    indicator: Required<TimelineGroupSortIndicatorOptions>;
}
```

## TimelineGroupColumnSortOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupColumnSortOptions<G extends TimelineGroupInput> {
    variants?: ReadonlyArray<TimelineGroupSortVariant<G>>;
    value?: (group: G) => TimelineGroupColumnValue;
    compare?: TimelineGroupColumnSortCompare<G>;
    cycle?: TimelineGroupSortCycle;
}
```

## TimelineGroupColumnValue

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupColumnValue = string | number | boolean | null | undefined;
```

## TimelineGroupHeaderAction

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupHeaderAction {
    id: string;
    label: string;
    bounds: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    onActivate: () => void;
    pressed?: boolean;
}
```

## TimelineGroupHoverStyle

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupHoverStyle {
    source?: 'labels' | 'tasks' | 'row';
    target?: 'labels' | 'chart' | 'row';
    fill?: string;
    color?: string;
    opacity?: number;
    outline?: TimelineOutlineStyle;
}
```

## TimelineGroupInput

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupInput {
    id: string;
    parentId?: TimelineChartEntityID | null;
    expanded?: boolean;
    visible?: boolean;
    allowOverlap?: boolean;
    ports?: TimelineGroupPortDefaults;
}
```

## TimelineGroupPortDefaults

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupPortDefaults {
    tasks?: TimelinePortInput;
    points?: TimelinePortInput;
}
```

## TimelineGroupRowContentContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupRowContentContext<G extends TimelineGroupInput> extends TimelineGroupCellContentContext<G>, TimelineGroupRowContext<G> {
}
```

## TimelineGroupRowContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupRowContext<G extends TimelineGroupInput> {
    group: G;
    depth: number;
    hasChildren: boolean;
    expanded: boolean;
}
```

## TimelineGroupsOptions

Из `@nova-lab/timeline`.

`InternalTimelineGroupsOptions` → [`TimelineGroupsOptions`](./helpers#timelinegroupsoptions)

```ts
export type TimelineGroupsOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<InternalTimelineGroupsOptions<G, T>, 'columns' | 'sortIndicator'> & {
    columns: Array<TimelineGroupColumnInput<G, T>>;
    sortIndicator?: false | TimelineGroupSortIndicatorOptions;
};
```

## TimelineGroupSortControls

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupSortControls = 'button' | 'menu' | 'buttons' | 'custom';
```

## TimelineGroupSortCycle

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupSortCycle = 'asc-desc-none' | 'asc-desc';
```

## TimelineGroupSortDirection

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupSortDirection = 'asc' | 'desc';
```

## TimelineGroupSortIndicatorIcon

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupSortIndicatorIcon = CanvasImageSource | string | NovaAssetRef<'icon' | 'image'> | undefined | null;
```

## TimelineGroupSortIndicatorOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupSortIndicatorOptions {
    visible?: boolean;
    idleIcon?: TimelineGroupSortIndicatorIcon;
    ascIcon?: TimelineGroupSortIndicatorIcon;
    descIcon?: TimelineGroupSortIndicatorIcon;
    size?: number;
    color?: string;
    activeColor?: string;
    opacity?: number;
    activeOpacity?: number;
    background?: string;
    activeBackground?: string;
    placement?: 'left' | 'right';
    reserveSpace?: boolean;
}
```

## TimelineGroupSortKey

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupSortKey<G extends TimelineGroupInput> {
    value: (group: G) => TimelineGroupColumnValue;
    direction?: TimelineGroupSortDirection | 'selected';
    nulls?: 'first' | 'last';
}
```

## TimelineGroupSortState

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupSortState {
    columnId: string | null;
    variantId?: string | null;
    direction: TimelineGroupSortDirection | null;
}
```

## TimelineGroupSortVariant

Из `@nova-lab/timeline`.

```ts
export type TimelineGroupSortVariant<G extends TimelineGroupInput> = {
    id: string;
    label: string;
    icon?: TimelineGroupSortIndicatorIcon;
    defaultDirection?: TimelineGroupSortDirection;
} & ({
    keys: ReadonlyArray<TimelineGroupSortKey<G>>;
    compare?: never;
} | {
    compare: TimelineGroupColumnSortCompare<G>;
    keys?: never;
});
```

## TimelineGroupsTreeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupsTreeOptions {
    enabled?: boolean;
    defaultExpanded?: boolean;
    indent?: number;
    disclosureColumnId?: string | null;
}
```

## TimelineHitTestPoint

Из `@nova-lab/timeline`.

```ts
export interface TimelineHitTestPoint {
    x: number;
    y: number;
}
```

## TimelineHoverPointer

Из `@nova-lab/timeline`.

```ts
export interface TimelineHoverPointer {
    area: TimelineArea | 'time-scale' | 'point' | 'link' | 'scrollbar';
    x: number;
    y: number;
    time: number | null;
    taskId: string | null;
    groupId: string | null;
    columnId: string | null;
    pointId: string | null;
    linkId: string | null;
    taskZone: 'start-edge' | 'body' | 'end-edge' | null;
    dragAction: TimelineTaskDragAction | null;
}
```

## TimelineLinkCreateCommitMode

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkCreateCommitMode = 'api' | 'event';
```

## TimelineLinkCreateController

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkCreateController {
    readonly enabled: boolean;
    readonly active: boolean;
    readonly once: boolean;
    setEnabled(enabled: boolean): void;
    activate(): void;
    deactivate(): void;
    toggle(): void;
    cancel(): void;
}
```

## TimelineLinkCreateControllerOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkCreateControllerOptions {
    enabled?: boolean;
    once?: boolean;
    onEnabledChange?: (enabled: boolean) => void;
}
```

## TimelineLinkCreateDirection

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkCreateDirection = 'from-to' | 'any';
```

## TimelineLinkCreatePluginOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkCreatePluginOptions {
    id?: string;
    enabled?: boolean;
    controller?: TimelineLinkCreateController;
    once?: boolean;
    direction?: TimelineLinkCreateDirection;
    commit?: TimelineLinkCreateCommitMode;
    layer?: TimelinePluginLayerPlacement;
    style?: TimelineLinkCreateStyle;
    createLink?: (context: {
        from: TimelineAnchorInput;
        to: TimelineAnchorInput;
    }) => TimelineLinkInput;
    validate?: (context: {
        link: TimelineLinkInput;
    }) => boolean | string;
    onCreate?: (context: {
        link: TimelineLinkInput;
    }) => void;
    onCancel?: (reason: 'escape' | 'toggle' | 'missing-target' | 'invalid-target') => void;
}
```

## TimelineLinkCreateStyle

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkCreateStyle {
    portFill?: string;
    portBorder?: string;
    portHoverFill?: string;
    portHoverBorder?: string;
    portDisabledFill?: string;
    previewStroke?: string;
    previewInvalidStroke?: string;
    previewWidth?: number;
    previewDash?: Array<number>;
    portRadius?: number;
    hoveredPortRadius?: number;
}
```

## TimelineLinkDragAction

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkDragAction = 'reconnectFrom' | 'reconnectTo' | 'moveRoutePoint';
```

## TimelineLinkDragInteractionConfig

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkDragInteractionConfig extends TimelinePointerInteractionConfig {
    area: TimelineLinkInteractionArea;
}
```

## TimelineLinkEditable

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkEditable = boolean | {
    from?: boolean;
    to?: boolean;
    reconnect?: boolean;
    route?: boolean;
};
```

## TimelineLinkInput

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkInput {
    id: string;
    from: TimelineAnchorInput;
    to: TimelineAnchorInput;
    kind?: string;
    profile?: string;
    label?: string;
    visible?: boolean;
    interactive?: boolean;
    selectable?: TimelineAnnotationSelectable;
    editable?: TimelineLinkEditable;
    route?: TimelineLinkRoute;
    custom?: unknown;
}
```

## TimelineLinkInteractionArea

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkInteractionArea = 'segment' | 'from-handle' | 'to-handle' | 'route-handle' | 'selected-route-handle' | 'any';
```

## TimelineLinkPattern

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkPattern = 'solid' | 'dash' | 'dot' | 'dash-dot';
```

## TimelineLinkRoute

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkRoute {
    mode: 'auto' | 'manual' | 'hybrid';
    type?: TimelineLinkRoutingType;
    points?: Array<TimelineRoutePoint>;
    cornerRadius?: number;
}
```

## TimelineLinkRoutingType

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkRoutingType = 'straight' | 'orthogonal' | 'bezier' | 'polyline';
```

## TimelineLinkVisibilityMode

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkVisibilityMode = 'both-endpoints' | 'any-endpoint' | 'connected' | 'geometry';
```

## TimelineLinkVisibilityPolicy

Из `@nova-lab/timeline`.

```ts
export type TimelineLinkVisibilityPolicy<L extends TimelineLinkInput = TimelineLinkInput> = TimelineLinkVisibilityMode | ((ctx: TimelineAnnotationLinkVisibilityContext<L>) => boolean);
```

## TimelineMarqueeSelectionController

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarqueeSelectionController {
    readonly enabled: boolean;
    readonly once: boolean;
    setEnabled(enabled: boolean): void;
    activate(): void;
    deactivate(): void;
    toggle(): void;
}
```

## TimelineMarqueeSelectionControllerOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarqueeSelectionControllerOptions {
    enabled?: boolean;
    once?: boolean;
    onEnabledChange?: (enabled: boolean) => void;
    onSelectionComplete?: (selectedTaskIds: Array<string>) => void;
}
```

## TimelineMarqueeSelectionHitMode

Из `@nova-lab/timeline`.

```ts
export type TimelineMarqueeSelectionHitMode = 'intersect' | 'contain';
```

## TimelineMarqueeSelectionMode

Из `@nova-lab/timeline`.

```ts
export type TimelineMarqueeSelectionMode = 'replace' | 'append';
```

## TimelineMarqueeSelectionPluginOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarqueeSelectionPluginOptions {
    id?: string;
    enabled?: boolean;
    controller?: TimelineMarqueeSelectionController;
    mode?: TimelineMarqueeSelectionMode;
    hitMode?: TimelineMarqueeSelectionHitMode;
    minDragPx?: number;
    style?: TimelineMarqueeSelectionStyle;
    layer?: TimelinePluginLayerPlacement;
    once?: boolean;
    onSelectionComplete?: (selectedTaskIds: Array<string>) => void;
}
```

## TimelineMarqueeSelectionStyle

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarqueeSelectionStyle {
    fill?: string;
    border?: string;
    borderWidth?: number;
    dash?: Array<number>;
    radius?: number;
}
```

## TimelineOverlayAnchor

Из `@nova-lab/timeline`.

```ts
export interface TimelineOverlayAnchor {
    kind?: 'root' | 'local' | 'pointer' | 'rect';
    x?: number;
    y?: number;
    width?: number;
    height?: number;
}
```

## TimelinePluginPoint

Из `@nova-lab/timeline`.

```ts
export interface TimelinePluginPoint {
    x: number;
    y: number;
    time: number;
    insideChart: boolean;
    insideTimeScale: boolean;
}
```

## TimelinePointDragAction

Из `@nova-lab/timeline`.

```ts
export type TimelinePointDragAction = 'moveTime' | 'moveGroup' | 'attachTask';
```

## TimelinePointDragInteractionConfig

Из `@nova-lab/timeline`.

```ts
export interface TimelinePointDragInteractionConfig extends TimelinePointerInteractionConfig {
    area: TimelinePointInteractionArea;
}
```

## TimelinePointEditable

Из `@nova-lab/timeline`.

```ts
export type TimelinePointEditable = boolean | {
    x?: boolean;
    group?: boolean;
    task?: boolean;
    snap?: boolean;
    constraints?: {
        minTime?: number;
        maxTime?: number;
        groups?: Array<string>;
    };
};
```

## TimelinePointerButton

Из `@nova-lab/timeline`.

```ts
export type TimelinePointerButton = 'left' | 'middle' | 'right';
```

## TimelinePointerInteractionConfig

Из `@nova-lab/timeline`.

```ts
export interface TimelinePointerInteractionConfig {
    enabled: boolean;
    buttons: Array<TimelinePointerButton>;
    modifiers: Array<TimelineInteractionModifier>;
}
```

## TimelinePointInput

Из `@nova-lab/timeline`.

```ts
export interface TimelinePointInput {
    id: string;
    time: number;
    groupId?: TimelineChartEntityID | null;
    taskId?: string;
    /** Vertical offset from the resolved group/task anchor, in canvas pixels. */
    offsetY?: number;
    kind?: string;
    profile?: string;
    label?: string;
    visible?: boolean;
    interactive?: boolean;
    selectable?: TimelineAnnotationSelectable;
    editable?: TimelinePointEditable;
    ports?: TimelinePortInput;
    custom?: unknown;
}
```

## TimelinePointInteractionArea

Из `@nova-lab/timeline`.

```ts
export type TimelinePointInteractionArea = 'point' | 'label' | 'any';
```

## TimelinePointShape

Из `@nova-lab/timeline`.

```ts
export type TimelinePointShape = 'circle' | 'square' | 'diamond' | 'triangle' | 'icon' | 'custom-asset';
```

## TimelinePointVisibilityMode

Из `@nova-lab/timeline`.

```ts
export type TimelinePointVisibilityMode = 'anchor' | 'geometry';
```

## TimelinePointVisibilityPolicy

Из `@nova-lab/timeline`.

```ts
export type TimelinePointVisibilityPolicy<P extends TimelinePointInput = TimelinePointInput> = TimelinePointVisibilityMode | ((ctx: TimelineAnnotationPointVisibilityContext<P>) => boolean);
```

## TimelinePortInput

Из `@nova-lab/timeline`.

```ts
export type TimelinePortInput = false | Array<TimelineAnchorPort | TimelinePortRule> | {
    enabled?: boolean;
    accept?: Array<TimelineAnchorPort | TimelinePortRule>;
    incoming?: Array<TimelineAnchorPort | TimelinePortRule>;
    outgoing?: Array<TimelineAnchorPort | TimelinePortRule>;
    ports?: Array<TimelineAnchorPort | TimelinePortRule>;
};
```

## TimelinePortMode

Из `@nova-lab/timeline`.

```ts
export type TimelinePortMode = 'incoming' | 'outgoing' | 'both' | 'none';
```

## TimelinePortRule

Из `@nova-lab/timeline`.

```ts
export interface TimelinePortRule {
    id?: string;
    side: TimelineAnchorPort;
    mode?: TimelinePortMode;
    align?: number;
    offset?: number;
    priority?: number;
}
```

## TimelineResolvedPort

Из `@nova-lab/timeline`.

```ts
export interface TimelineResolvedPort {
    id?: string;
    side: TimelineAnchorPort;
    mode: TimelinePortMode;
    x: number;
    y: number;
    bounds: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    entityType: 'task' | 'background' | 'point' | 'time';
    entityId: string;
}
```

## TimelineRootData

Из `@nova-lab/timeline`.

```ts
export interface TimelineRootData<G extends TimelineGroupInput, T extends TimelineTaskInput, P extends TimelinePointInput = TimelinePointInput, L extends TimelineLinkInput = TimelineLinkInput> {
    groups?: Array<G>;
    tasks?: Array<T>;
    backgrounds?: Array<T>;
    points?: Array<P>;
    links?: Array<L>;
}
```

## TimelineRootFocusOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineRootFocusOptions {
    vAlign: 'start' | 'center' | 'end' | 'none';
    hAlign: 'start' | 'center' | 'end' | 'none';
    select?: boolean;
}
```

## TimelineRootRemoveData

Из `@nova-lab/timeline`.

```ts
export interface TimelineRootRemoveData {
    groups?: Array<string>;
    tasks?: Array<string>;
    backgrounds?: Array<string>;
    points?: Array<string>;
    links?: Array<string>;
}
```

## TimelineRootSyncMode

Из `@nova-lab/timeline`.

```ts
export type TimelineRootSyncMode = false | 'auto';
```

## TimelineRootUpdateData

Из `@nova-lab/timeline`.

```ts
export interface TimelineRootUpdateData<G extends TimelineGroupInput, T extends TimelineTaskInput, P extends TimelinePointInput = TimelinePointInput, L extends TimelineLinkInput = TimelineLinkInput> {
    groups?: Array<Partial<G> & {
        id: string;
    }>;
    tasks?: Array<Partial<T> & {
        id: string;
    }>;
    backgrounds?: Array<Partial<T> & {
        id: string;
    }>;
    points?: Array<Partial<P> & {
        id: string;
    }>;
    links?: Array<Partial<L> & {
        id: string;
    }>;
}
```

## TimelineRoutePoint

Из `@nova-lab/timeline`.

```ts
export type TimelineRoutePoint = {
    type: 'time-group';
    time: number;
    groupId: TimelineChartEntityID;
    y?: number;
} | {
    type: 'offset';
    from: 'from' | 'to';
    dx: number;
    dy: number;
} | {
    type: 'canvas';
    x: number;
    y: number;
} | {
    type: 'anchor';
    anchor: TimelineAnchorInput;
};
```

## TimelineTask

Из `@nova-lab/timeline`.

```ts
export interface TimelineTask<G extends TimelineGroupInput, T extends TimelineTaskInput> extends IndexCollectionEntity<string>, TimelineContext<G, T> {
    item: T;
    group: TimelineGroup<G, T> | null;
    type: 'range' | 'background' | 'task-group';
    rowIndex: number;
    x: number;
    y: number;
    width: number;
    height: number;
    visibleRects: Array<DataRect>;
    isShadowTask: boolean;
    isOverlapped: boolean;
    overlapDeps: TimelineTaskOverlapDeps;
    overlapOrderMode: 'collapsed-overlap' | null;
    overlapZRank: number;
    overlapComponentId: string | null;
    overlapOrderBuildId: number;
    isSelected: boolean;
    cluster: false;
    childTasks?: Array<TimelineTask<G, T>>;
    taskGroupKey?: string | null;
    parentTaskGroupId?: string | null;
}
```

## TimelineTaskContextMenuActionContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskContextMenuActionContext<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> extends TimelineTaskContextMenuContext<G, T> {
    item: TimelineTaskContextMenuItem<G, T>;
    close(event?: Event): void;
}
```

## TimelineTaskContextMenuAnchorMode

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskContextMenuAnchorMode = 'task' | 'pointer';
```

## TimelineTaskContextMenuApi

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskContextMenuApi {
    focusOnTask(taskId: string, options?: TimelineRootFocusOptions): boolean;
    selectTasks(taskIds: Array<string>, options?: {
        clearPrevious?: boolean;
    }): void;
    clearSelection(): void;
    refresh(options?: TimelineRefreshOptions): void;
    openOverlay(input: TimelineOverlayInput, payload?: Record<string, unknown>): string | null;
    closeOverlay(id?: string, event?: Event): void;
    closeOverlays(event?: Event): void;
    updateOverlay(id: string, patch: TimelineOverlayProps & Record<string, unknown>): void;
}
```

## TimelineTaskContextMenuContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskContextMenuContext<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    event: MouseEvent;
    task: T;
    group: G | null;
    anchor: TimelineOverlayAnchor;
    api: TimelineTaskContextMenuApi;
}
```

## TimelineTaskContextMenuItem

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskContextMenuItem<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> extends TimelineActionListItem {
    closeOnClick?: boolean;
    onClick?: (context: TimelineTaskContextMenuActionContext<G, T>) => void;
}
```

## TimelineTaskContextMenuOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskContextMenuOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    enabled?: boolean;
    trigger?: TimelineTaskContextMenuTrigger;
    overlayType?: string;
    anchor?: TimelineTaskContextMenuAnchorMode;
    placement?: TimelineOverlayPlacement;
    offset?: number;
    collision?: TimelineOverlayCollisionOptions;
    width?: number;
    height?: number;
    items?: Array<TimelineTaskContextMenuItem<G, T>> | ((context: TimelineTaskContextMenuContext<G, T>) => Array<TimelineTaskContextMenuItem<G, T>>);
}
```

## TimelineTaskContextMenuTrigger

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskContextMenuTrigger = 'click' | 'contextmenu' | 'both';
```

## TimelineTaskDensityLodOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskDensityLodOptions {
    enabled: boolean;
    maxTaskWidthPx?: number;
    maxGapPx?: number;
    minClusterSize?: number;
    color?: string | [number, number, number, number];
}
```

## TimelineTaskDragAction

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskDragAction = 'moveGroup' | 'moveTime' | 'resizeStart' | 'resizeEnd';
```

## TimelineTaskDragAppearance

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskDragAppearance {
    cursors: Record<TimelineTaskDragAction, NovaNativeCursor>;
    handles: Record<'resizeStart' | 'resizeEnd', TimelineTaskDragHandleAppearance>;
}
```

## TimelineTaskDragAppearanceOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskDragAppearanceOptions<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    default?: TimelineTaskDragAppearance;
    resolve?: (context: {
        task: T;
        group: G | null;
        hovered: boolean;
        modifiers: Readonly<{
            altKey: boolean;
            metaKey: boolean;
            ctrlKey: boolean;
            shiftKey: boolean;
        }>;
    }) => TimelineTaskDragAppearance | undefined;
}
```

## TimelineTaskDragHandleAppearance

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskDragHandleAppearance = {
    type: 'lines';
    color?: string;
    visible?: boolean;
} | {
    type: 'image';
    source: Extract<TimelineVisualPrimitive, {
        type: 'image';
    }>['source'];
    visible?: boolean;
};
```

## TimelineTaskDragInteractionConfig

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskDragInteractionConfig extends TimelinePointerInteractionConfig {
    area: TimelineTaskInteractionArea;
    edgeSizePx?: number;
}
```

## TimelineTaskInput

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskInput {
    id: string;
    type?: 'range' | 'background' | 'task-group';
    kind?: string;
    profile?: string;
    groupId: TimelineChartEntityID | null;
    startTime: number;
    endTime: number;
    visible?: boolean;
    /** Show this task while its own group is expanded, collapsed, or in either state. */
    showWhenGroup?: 'expanded' | 'collapsed' | 'always';
    selectable?: boolean | {
        enabled?: boolean;
    };
    editable?: boolean | {
        startTime: boolean;
        endTime: boolean;
        group: boolean;
        move?: boolean;
    };
    ports?: TimelinePortInput;
    taskGroupKey?: string | null;
    custom?: unknown;
}
```

## TimelineTaskInteractionArea

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskInteractionArea = 'body' | 'start-edge' | 'end-edge' | 'any';
```

## TimelineTaskOverlapDeps

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskOverlapDeps extends Iterable<string> {
    readonly size: number;
    has(id: string): boolean;
    forEach(visit: (id: string) => void): void;
}
```

## TimelineTaskPlanReuseMode

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskPlanReuseMode = 'full' | 'viewport-transform' | 'batch-reuse' | 'skip-custom';
```

## TimelineTaskSelectionHighlightConfig

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskSelectionHighlightConfig<G extends TimelineGroupInput, T extends TimelineTaskInput> = false | TimelineTaskSelectionHighlightOptions<G, T>;
```

## TimelineTaskSelectionHighlightContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskSelectionHighlightContext<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    readonly task: TimelineTask<G, T>;
    readonly item: T;
    readonly group: TimelineGroup<G, T> | null;
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    readonly shadow?: TaskShadow<G, T> | null;
}
```

## TimelineTaskSelectionHighlightOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskSelectionHighlightOptions<G extends TimelineGroupInput, T extends TimelineTaskInput> extends Required<Omit<TimelineTaskSelectionHighlightStyle<G, T>, 'radius'>> {
    enabled: boolean;
    radius: TimelineTaskSelectionHighlightRadius<G, T>;
    /** A style or false overrides the outline for this item. Undefined uses the chart and profile settings. */
    resolve?: (item: T) => TimelineTaskSelectionHighlightStyle<G, T> | false | undefined;
}
```

## TimelineTaskSelectionHighlightRadius

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskSelectionHighlightRadius<G extends TimelineGroupInput, T extends TimelineTaskInput> = number | 'auto' | ((ctx: TimelineTaskSelectionHighlightContext<G, T>) => number | null | undefined);
```

## TimelineTaskSelectionHighlightStyle

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskSelectionHighlightStyle<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    color?: string;
    width?: number;
    offset?: number;
    radius?: TimelineTaskSelectionHighlightRadius<G, T>;
    minVisibleWidth?: number;
}
```

## TimelineTasksOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTasksOptions<T extends TimelineTaskInput> {
    order: null | ((a: T, b: T) => number);
    filter: null | ((task: T) => boolean);
    height: number;
    rowGap: number;
    graphicsEnabled: boolean;
    dragPreview?: 'shadow' | 'task';
    dragShadow?: false | TimelineDragShadowStyle;
    dragOriginOutline?: false | TimelineOutlineStyle;
    hoverOutline?: false | TimelineOutlineStyle;
}
```

## TimelineTooltipAnchor

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipAnchor {
    x: number;
    y: number;
    width?: number;
    height?: number;
    placement?: 'cursor' | 'top' | 'right' | 'bottom' | 'left';
}
```
