---
description: "@nova-lab/timeline 2.3.0-dev.66. Вспомогательные типы сигнатур."
---

# Timeline · Вспомогательные типы сигнатур

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

Эти имена поясняют сигнатуры. Импортируйте только символы из указателя API.

## TimelineContext

```ts
export interface TimelineContext<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    chart: TimelineTemplateHostApi<G, T>;
    api: TimelineChartApi;
}
```

## mount

```ts
declare function mount<G extends TimelineGroupInput, T extends TimelineTaskInput>(targetInput: string | HTMLElement, config: TimelineChartMountConfig<G, T>): TimelineChartHandle<G, T>;
```

## mountInScene

```ts
declare function mountInScene<E extends EventList, G extends TimelineGroupInput, T extends TimelineTaskInput>(parent: NovaNode<E>, config: TimelineSceneMountConfig<G, T>): TimelineSceneHandle<G, T>;
```

## linkTimelineViewports

```ts
export declare function linkTimelineViewports(charts: ReadonlyArray<Chart>, options?: TimelineViewportLinkOptions): TimelineViewportConnection;
```

## TimelineGroupColumnDescriptor

```ts
export type TimelineGroupColumnDescriptor<G extends TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<GroupColumnInput<G, T>, 'template' | 'headerTemplate'>;
```

## TimelinePointEventPayload

```ts
export interface TimelinePointEventPayload {
    event: MouseEvent;
    point: TimelinePointInput;
    port?: TimelineResolvedPort | null;
}
```

## TimelinePointDragPayload

```ts
export interface TimelinePointDragPayload extends TimelinePointEventPayload {
    previous: {
        time: number;
        groupId?: string | null;
        taskId?: string;
    };
    next: {
        time: number;
        groupId?: string | null;
        taskId?: string;
    };
    valid: boolean;
}
```

## TimelineLinkEventPayload

```ts
export interface TimelineLinkEventPayload {
    event: MouseEvent;
    link: TimelineLinkInput;
    from?: {
        x: number;
        y: number;
        port?: TimelineResolvedPort;
    };
    to?: {
        x: number;
        y: number;
        port?: TimelineResolvedPort;
    };
    route?: Array<{
        x: number;
        y: number;
    }>;
}
```

## TimelineLinkReconnectPayload

```ts
export interface TimelineLinkReconnectPayload extends TimelineLinkEventPayload {
    endpoint: 'from' | 'to';
    originalAnchor: TimelineAnchorInput;
    previewAnchor: TimelineAnchorInput | null;
    targetAnchor: TimelineAnchorInput | null;
    hoveredPort?: TimelineResolvedPort | null;
    valid: boolean;
    reason?: string;
}
```

## TimelineLinkRouteEditPayload

```ts
export interface TimelineLinkRouteEditPayload extends TimelineLinkEventPayload {
    pointIndex?: number;
    previousPoint?: TimelineRoutePoint;
    nextPoint?: TimelineRoutePoint;
}
```

## TimelineSelectionChangedPayload

```ts
export interface TimelineSelectionChangedPayload {
    event?: MouseEvent | KeyboardEvent;
    previous: {
        taskIds: Array<string>;
        pointIds: Array<string>;
        linkIds: Array<string>;
    };
    next: {
        taskIds: Array<string>;
        pointIds: Array<string>;
        linkIds: Array<string>;
    };
    reason: 'click' | 'api' | 'drag' | 'delete' | 'clear' | 'reconnect';
}
```

## TimelineAnnotationSelectionChangedPayload

```ts
export interface TimelineAnnotationSelectionChangedPayload {
    event?: MouseEvent | KeyboardEvent;
    previous: {
        pointIds: Array<string>;
        linkIds: Array<string>;
    };
    next: {
        pointIds: Array<string>;
        linkIds: Array<string>;
    };
    reason: 'click' | 'api' | 'drag' | 'delete' | 'clear' | 'reconnect';
}
```

## TimelineAnnotationValidationPayload

```ts
export interface TimelineAnnotationValidationPayload {
    event?: Event;
    entityType: 'point' | 'link' | 'port';
    entityId: string;
    code: 'port-disabled' | 'direction-not-allowed' | 'target-not-found' | 'cycle' | 'readonly' | 'constraint';
    message?: string;
    details?: unknown;
}
```

## TimelineGroupColumnAdornment

```ts
export interface TimelineGroupColumnAdornment<G extends TimelineGroupInput> {
    type: 'dot' | 'icon';
    active?: TimelineGroupColumnPresentationValue<G, boolean>;
    color?: TimelineGroupColumnPresentationValue<G, string>;
    icon?: TimelineGroupColumnPresentationValue<G, TimelineUiIconSource>;
    size?: TimelineGroupColumnPresentationValue<G, number>;
    gap?: TimelineGroupColumnPresentationValue<G, number>;
}
```

## GroupColumnInput

```ts
export interface GroupColumnInput<G extends TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    id: string;
    title: string;
    data: (g: G) => string;
    width: number;
    value?: (g: G) => TimelineGroupColumnValue;
    sortable?: boolean | TimelineGroupColumnSortOptions<G>;
    sortControls?: TimelineGroupSortControls;
    sortDefault?: TimelineGroupSortDirection;
    sortIndicator?: false | TimelineGroupSortIndicatorOptions;
    presentation?: TimelineGroupColumnPresentation<G>;
    template?: TimelineTemplateFactory<GroupColumn<G, T>>;
    headerTemplate?: TimelineTemplateFactory<GroupColumnHeader<G, T>>;
}
```

## TimelineGroupColumnPresentation

```ts
export interface TimelineGroupColumnPresentation<G extends TimelineGroupInput> {
    header?: TimelineGroupColumnHeaderPresentation;
    disclosure?: {
        shape?: 'plus-minus' | 'triangle';
        color?: TimelineGroupColumnPresentationValue<G, string>;
        size?: number;
    };
    meter?: {
        value: (group: G) => number;
        segments?: number;
        color?: TimelineGroupColumnPresentationValue<G, string>;
        emptyColor?: TimelineGroupColumnPresentationValue<G, string>;
    };
    background?: TimelineGroupColumnPresentationValue<G, string>;
    selectedBackground?: TimelineGroupColumnPresentationValue<G, string>;
    hoveredBackground?: TimelineGroupColumnPresentationValue<G, string>;
    color?: TimelineGroupColumnPresentationValue<G, string>;
    selectedColor?: TimelineGroupColumnPresentationValue<G, string>;
    hoveredColor?: TimelineGroupColumnPresentationValue<G, string>;
    fontFamily?: TimelineGroupColumnPresentationValue<G, string>;
    fontSize?: TimelineGroupColumnPresentationValue<G, number>;
    fontWeight?: TimelineGroupColumnPresentationValue<G, NonNullable<NovaTextFont>['weight']>;
    paddingStart?: TimelineGroupColumnPresentationValue<G, number>;
    paddingEnd?: TimelineGroupColumnPresentationValue<G, number>;
    overflow?: 'clip' | 'ellipsis';
    leading?: TimelineGroupColumnAdornment<G>;
    trailing?: TimelineGroupColumnAdornment<G>;
    align?: TimelineGroupColumnPresentationValue<G, 'left' | 'center' | 'right'>;
    resolve?: (group: G, cell?: {
        value: string;
        width: number;
    }) => Partial<Omit<TimelineGroupColumnPresentation<G>, 'resolve'>> | undefined;
    content?: (context: TimelineGroupCellContentContext<G>) => ReadonlyArray<TimelineVisualPrimitive> | undefined;
}
```

## TimelineGroupColumnPresentationValue

```ts
export type TimelineGroupColumnPresentationValue<G extends TimelineGroupInput, V> = V | ((group: G) => V | undefined);
```

## TimelineGroupColumnSortContext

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

## TimelineGroupsOptions

```ts
export interface TimelineGroupsOptions<G extends TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    visible: boolean;
    columns: Array<GroupColumnInput<G, T>>;
    /** Selects a single cell spanning the group panel. Return undefined for the usual columns. */
    rowPresentation?: ((context: TimelineGroupRowContext<G>) => TimelineGroupRowPresentation<G> | undefined) | null;
    order: null | ((a: G, b: G) => number);
    sort?: TimelineGroupSortState;
    sortCycle?: TimelineGroupSortCycle;
    sortIndicator?: false | TimelineGroupSortIndicatorOptions;
    onSortChange?: (sort: TimelineGroupSortState) => void;
    filter: null | ((group: G) => boolean);
    paddingY: number;
    tree?: TimelineGroupsTreeOptions;
    hover?: false | TimelineGroupHoverStyle;
}
```

## TimelineGroupSortIndicatorIcon

```ts
export type TimelineGroupSortIndicatorIcon = TimelineUiIconSource;
```

## TimelineClickInteractionConfig

```ts
export interface TimelineClickInteractionConfig {
    enabled: boolean;
    trigger: 'click' | 'dblclick' | 'context';
    modifiers: Array<TimelineInteractionModifier>;
    area: TimelineLinkInteractionArea;
}
```

## TimelineOptions

```ts
export interface TimelineOptions<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    locale: string;
    taskGrouping: TaskGroupingOptions<T>;
    timeScale: TimelineTimeScaleOptions;
    groups: TimelineGroupsOptions<G, T>;
    tasks: TimelineTasksOptions<T>;
    profiles: TimelineProfilesOptions<G, T>;
    ungroupedPanel: TimelineUngroupedPanelOptions;
    timeRange: TimelineTimeRangeOptions;
    viewport: TimelineViewportOptions;
    snap: TimelineSnap;
    snapProximityPx?: number;
    interaction: TimelineInteractionOptions<G, T>;
    taskContextMenu?: TimelineTaskContextMenuOptions<G, T>;
    history?: TimelineHistoryOptions;
    tooltipDelay: number;
    tooltip: TimelineTooltipOptions<G, T>;
    timezone: string;
    clusterThresholdPx: number;
    executor: {
        delay: number;
        maxDelay: number;
    };
    scroll: TimelineScrollOptions;
    resize: TimelineResizeOptions;
    grid: GridConfig;
    selection: Array<SelectionConfig>;
    selectionScope: TimelineAnnotationSelectionScope;
    annotations?: TimelineAnnotationOptions;
    selectionHighlight: TimelineTaskSelectionHighlightConfig<G, T>;
    rendering: TimelineRenderingOptions;
}
```

## TimelineProfileSelector

```ts
export type TimelineProfileSelector<E> = string | ((entity: E) => string | null | undefined);
```

## TimelineDprReason

```ts
export type TimelineDprReason = 'disabled' | 'initial' | 'pressure' | 'headroom' | 'idle' | 'no-benefit' | 'limits';
```

## TimelineRectRecipe

```ts
export interface TimelineRectRecipe<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    id?: string;
    active?: TimelineRecipeValue<G, T, boolean, P>;
    layer?: TimelineRecipeValue<G, T, 'base' | 'overlay', P>;
    x: TimelineRecipeValue<G, T, number, P>;
    y: TimelineRecipeValue<G, T, number, P>;
    width: TimelineRecipeValue<G, T, number, P>;
    height: TimelineRecipeValue<G, T, number, P>;
    color: TimelineRecipeValue<G, T, string | [number, number, number, number], P>;
    opacity?: TimelineRecipeValue<G, T, number, P>;
    minWidthPx?: TimelineRecipeValue<G, T, number, P>;
    radius?: TimelineRecipeValue<G, T, number, P>;
}
```

## TimelineStripeRecipe

```ts
export interface TimelineStripeRecipe<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    id?: string;
    active?: TimelineRecipeValue<G, T, boolean, P>;
    fill: TimelineRecipeValue<G, T, NovaAssetDrawableInput, P>;
    x: TimelineRecipeValue<G, T, number, P>;
    y: TimelineRecipeValue<G, T, number, P>;
    width: TimelineRecipeValue<G, T, number, P>;
    height: TimelineRecipeValue<G, T, number, P>;
}
```

## TimelineBorderRecipe

```ts
export interface TimelineBorderRecipe<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    id?: string;
    active?: TimelineRecipeValue<G, T, boolean, P>;
    layer?: TimelineRecipeValue<G, T, 'base' | 'overlay', P>;
    x: TimelineRecipeValue<G, T, number, P>;
    y: TimelineRecipeValue<G, T, number, P>;
    width: TimelineRecipeValue<G, T, number, P>;
    height: TimelineRecipeValue<G, T, number, P>;
    color: TimelineRecipeValue<G, T, string, P>;
    widthPx: TimelineRecipeValue<G, T, number, P>;
    radius?: TimelineRecipeValue<G, T, number, P>;
    dashPattern?: TimelineRecipeValue<G, T, [number, number] | undefined, P>;
    position?: TimelineRecipeValue<G, T, NovaBorder['position'], P>;
}
```

## TimelineIconRecipe

```ts
export interface TimelineIconRecipe<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    opacity?: TimelineRecipeValue<G, T, number, P>;
    id?: string;
    active?: TimelineRecipeValue<G, T, boolean, P>;
    asset: TimelineRecipeValue<G, T, NovaAssetDrawableInput, P>;
    x: TimelineRecipeValue<G, T, number, P>;
    y: TimelineRecipeValue<G, T, number, P>;
    width: TimelineRecipeValue<G, T, number, P>;
    height: TimelineRecipeValue<G, T, number, P>;
    clip?: TimelineRecipeValue<G, T, DataRect | undefined, P>;
}
```

## TimelineLabelRecipe

```ts
export interface TimelineLabelRecipe<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    opacity?: TimelineRecipeValue<G, T, number, P>;
    id?: string;
    active?: TimelineRecipeValue<G, T, boolean, P>;
    text: TimelineRecipeValue<G, T, string, P>;
    minWidthPx?: TimelineRecipeValue<G, T, number, P>;
    minHeightPx?: TimelineRecipeValue<G, T, number, P>;
    x: TimelineRecipeValue<G, T, number, P>;
    y: TimelineRecipeValue<G, T, number, P>;
    width: TimelineRecipeValue<G, T, number, P>;
    height: TimelineRecipeValue<G, T, number, P>;
    font?: TimelineRecipeValue<G, T, NovaTextFont | undefined, P>;
    color?: TimelineRecipeValue<G, T, string, P>;
    align?: TimelineRecipeValue<G, T, NovaTextAlign | undefined, P>;
    lineHeight?: TimelineRecipeValue<G, T, number | undefined, P>;
    padding?: NovaStylePadding;
    ellipsis?: boolean;
    textMode?: TimelineTextRenderMode;
    clip?: TimelineRecipeValue<G, T, DataRect | true | false | null | undefined, P>;
}
```

## TimelineChartApi

```ts
export interface TimelineChartApi {
    readonly taskHeight: number;
    hasTaskOverlap(taskId: string): boolean;
    getOverlappingTaskIds(taskId: string): string[];
    readonly styles: TimelineStyleTokenResolver;
    readonly pxPerMs: number;
    timeToPx(time: number): number;
    pxToTime(px: number): number;
    cropRectToVisible(rect: NovaRect, visible: NovaRect): NovaRect | null;
    resolveThemeToken(name: string, fallback?: string): string;
    resolveThemeNumber(name: string, fallback: number): number;
}
```

## TimelineStyleTokenResolver

```ts
export interface TimelineStyleTokenResolver {
    token(name: string, fallback?: string, dirty?: TimelineStyleDirtyPolicy): string;
    record(name: string, dirty?: TimelineStyleDirtyPolicy): void;
}
```

## TimelineTaskRenderProfile

```ts
export interface TimelineTaskRenderProfile<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    schema?: (ctx: TimelineTask<G, T>) => NovaSchema;
    recipe?: TimelineTaskRecipe<G, T>;
    contract?: TimelineTaskProfileContract;
    selectionHighlight?: false | TimelineTaskSelectionHighlightStyle<G, T>;
    variants?: Array<TimelineTaskRenderProfileVariant<G, T>>;
}
```

## TimelineTaskRenderProfileVariant

```ts
export interface TimelineTaskRenderProfileVariant<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    name: string;
    default?: boolean;
    minTaskWidthPx?: number;
    maxTaskWidthPx?: number;
    when?: (task: T) => boolean;
    schema: (ctx: TimelineTask<G, T>) => NovaSchema;
    recipe?: TimelineTaskRecipe<G, T>;
    contract?: TimelineTaskProfileContract;
    selectionHighlight?: false | TimelineTaskSelectionHighlightStyle<G, T>;
}
```

## tokens

```ts
declare const tokens: {
    readonly day: {
        readonly day: "numeric";
    };
    readonly 'day:2': {
        readonly day: "2-digit";
    };
    readonly month: {
        readonly month: "numeric";
    };
    readonly 'month:2': {
        readonly month: "2-digit";
    };
    readonly 'month:short': {
        readonly month: "short";
    };
    readonly 'month:long': {
        readonly month: "long";
    };
    readonly year: {
        readonly year: "numeric";
    };
    readonly 'year:2': {
        readonly year: "2-digit";
    };
    readonly 'weekday:short': {
        readonly weekday: "short";
    };
    readonly 'weekday:long': {
        readonly weekday: "long";
    };
    readonly date: {
        readonly dateStyle: "short";
    };
    readonly time: {
        readonly hour: "2-digit";
        readonly minute: "2-digit";
        readonly hourCycle: "h23";
    };
    readonly 'time:seconds': {
        readonly hour: "2-digit";
        readonly minute: "2-digit";
        readonly second: "2-digit";
        readonly hourCycle: "h23";
    };
    readonly 'time:ms': {
        readonly hour: "2-digit";
        readonly minute: "2-digit";
        readonly second: "2-digit";
        readonly fractionalSecondDigits: 3;
        readonly hourCycle: "h23";
    };
};
```

## TimelineTimeScaleTick

```ts
export type TimelineTimeScaleTick = TimelineTimeScalePlanTick | TimelineTimeScalePlanStripeTick;
```

## TimelineTooltipDescription

```ts
export interface TimelineTooltipDescription {
    title: string;
    details?: ReadonlyArray<string>;
}
```

## Chart

```ts
type Chart = TimelineChartHandle<any, any>;
```

## TimelineTimeUnit

```ts
export type TimelineTimeUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'quarter' | 'year';
```

## TimelineTemplateHostApi

```ts
export interface TimelineTemplateHostApi<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    readonly store: TimelineTemplateStoreApi<G, T>;
}
```

## TimelineUiIconSource

```ts
export type TimelineUiIconSource = CanvasImageSource | string | NovaAssetRef<'icon' | 'image'> | undefined | null;
```

## TimelineGroupSortIndicatorOptions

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

## TimelineTemplateFactory

```ts
export type TimelineTemplateFactory<Context> = (ctx: Context) => NovaSchema;
```

## GroupColumn

```ts
export interface GroupColumn<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineContext<G, T> {
    hasSelectedTask?: boolean;
    group: TimelineGroup<G, T>;
    column: GroupColumnInput<G, T>;
    data: string;
    hoverStyle?: false | TimelineGroupHoverStyle;
    treeDisclosureColumn: boolean;
    treeIndent: number;
    y: number;
    x: number;
    height: number;
    width: number;
}
```

## GroupColumnHeader

```ts
export interface GroupColumnHeader<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineUIContext<G, T> {
    column: GroupColumnInput<G, T>;
    sort: TimelineGroupColumnSortContext;
    actions?: ReadonlyArray<TimelineGroupHeaderAction>;
    x: number;
    y: number;
    width: number;
    height: number;
}
```

## TimelineGroupColumnHeaderPresentation

```ts
export interface TimelineGroupColumnHeaderPresentation {
    background?: string;
    color?: string;
    font?: NovaTextFont;
    align?: 'left' | 'center' | 'right';
    paddingX?: number;
}
```

## TimelineTaskContextMenuOptions

```ts
export interface TimelineTaskContextMenuOptions<G extends TimelineGroupInput, T extends TimelineTaskInput> {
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

## TimelineTooltipOptions

```ts
export interface TimelineTooltipOptions<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    enabled?: boolean;
    delay?: number;
    hideDelay?: number;
    trigger?: TimelineTooltipTrigger;
    placement?: 'cursor' | 'top' | 'right' | 'bottom' | 'left';
    position?: TimelineTooltipPosition<G, T>;
    followCursor?: boolean;
    className?: string | Array<string>;
    contentClassName?: string | Array<string>;
    resolve?: import('../../../../timeline-chart.types.js').TimelineTooltipOptions<G, T>['resolve'];
    resolveHover?: import('../../../../timeline-chart.types.js').TimelineTooltipOptions<G, T>['resolveHover'];
    describe?: (context: {
        task: T;
        group: G | null;
    }) => TimelineTooltipDescription | null;
    background?: string;
    resolveContent?: (ctx: Tooltip<G, T>) => NovaSchema | null;
}
```

## TimelineStyleDirtyPolicy

```ts
export type TimelineStyleDirtyPolicy = TimelineUiStyleDirtyPolicy;
```

## TimelineTimeScalePlanTick

```ts
export interface TimelineTimeScalePlanTick {
    value: number;
    x: number;
    label: string;
}
```

## TimelineTimeScalePlanStripeTick

```ts
export interface TimelineTimeScalePlanStripeTick extends TimelineTimeScalePlanTick {
    endValue: number;
    endX: number;
    width: number;
    index: number;
}
```

## TimelineTemplateStoreApi

```ts
export interface TimelineTemplateStoreApi<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    readonly groupsWidth: number;
    readonly mainPanelWidth: number;
    readonly visibleBlocks: ReadonlyIndexCollection<TimelineBlock<G, T>, TimelineChartEntityID>;
}
```

## TimelineUIContext

```ts
export interface TimelineUIContext<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    chart: TimelineTemplateHostApi<G, T>;
    store: TimelineTemplateStoreApi<G, T>;
    api: {
        readonly pxPerMs: number;
        timeToPx(time: number): number;
        pxToTime(px: number): number;
        resolveThemeToken(name: string, fallback?: string): string;
        resolveThemeNumber(name: string, fallback: number): number;
        cropRectToVisible(rect: NovaRect, visible: NovaRect): NovaRect | null;
    };
}
```

## TimelineTaskContextMenuTrigger

```ts
export type TimelineTaskContextMenuTrigger = 'click' | 'contextmenu' | 'both';
```

## TimelineTaskContextMenuAnchorMode

```ts
export type TimelineTaskContextMenuAnchorMode = 'task' | 'pointer';
```

## TimelineOverlayPlacement

```ts
export type TimelineOverlayPlacement = TimelineUiOverlayPlacement;
```

## TimelineOverlayCollisionOptions

```ts
export type TimelineOverlayCollisionOptions = TimelineUiOverlayCollisionOptions;
```

## TimelineTaskContextMenuItem

```ts
export interface TimelineTaskContextMenuItem<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineActionListItem {
    closeOnClick?: boolean;
    onClick?: (context: TimelineTaskContextMenuActionContext<G, T>) => void;
}
```

## TimelineTaskContextMenuContext

```ts
export interface TimelineTaskContextMenuContext<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    event: MouseEvent;
    task: T;
    group: G | null;
    anchor: TimelineOverlayAnchor;
    api: TimelineTaskContextMenuApi;
}
```

## TimelineTooltipTrigger

```ts
export type TimelineTooltipTrigger = TooltipTrigger;
```

## TimelineTooltipPosition

```ts
export type TimelineTooltipPosition<G extends TimelineGroupInput, T extends TimelineTaskInput> = 'cursor' | 'task' | ((ctx: TimelineTooltipPositionContext<G, T>) => TimelineTooltipAnchor | null | undefined);
```

## Tooltip

```ts
export interface Tooltip<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineUIContext<G, T> {
    type: 'task';
    task: TimelineTask<G, T>;
    group: TimelineGroup<G, T> | null;
    x: number;
    y: number;
    width: number;
    height: number;
    placement?: 'cursor' | 'top' | 'right' | 'bottom' | 'left';
    mouseX: number;
    mouseY: number;
}
```

## TimelineUiStyleDirtyPolicy

```ts
export interface TimelineUiStyleDirtyPolicy {
    update?: boolean;
    matrix?: boolean;
    render?: boolean;
}
```

## TimelineUiOverlayPlacement

```ts
export type TimelineUiOverlayPlacement = 'top' | 'top-start' | 'top-end' | 'right' | 'right-start' | 'right-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'left-start' | 'left-end' | 'center';
```

## TimelineUiOverlayCollisionOptions

```ts
export interface TimelineUiOverlayCollisionOptions {
    mode?: TimelineUiOverlayCollisionMode;
    padding?: number;
}
```

## TimelineActionListItem

```ts
export type TimelineActionListItem = ActionListItem;
```

## TimelineTaskContextMenuActionContext

```ts
export interface TimelineTaskContextMenuActionContext<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineTaskContextMenuContext<G, T> {
    item: TimelineTaskContextMenuItem<G, T>;
    close: (event?: Event) => void;
}
```

## TimelineOverlayAnchor

```ts
export type TimelineOverlayAnchor = TimelineUiOverlayAnchor;
```

## TimelineTaskContextMenuApi

```ts
export interface TimelineTaskContextMenuApi {
    focusOnTask(taskId: string, options?: {
        vAlign: 'start' | 'center' | 'end' | 'none';
        hAlign: 'start' | 'center' | 'end' | 'none';
        select?: boolean;
    }): boolean;
    selectTasks(taskIds: Array<string>, options?: {
        clearPrevious?: boolean;
    }): void;
    clearSelection(): void;
    refresh(): void;
    openOverlay(input: TimelineOverlayInput, payload?: Record<string, unknown>): string | null;
    closeOverlay(id?: string, event?: Event): void;
    closeOverlays(event?: Event): void;
    updateOverlay(id: string, patch: TimelineOverlayProps & Record<string, unknown>): void;
}
```

## TooltipTrigger

```ts
export type TooltipTrigger = 'hover' | 'focus' | 'click' | 'manual' | {
    pointer?: TooltipPointerTrigger;
    keyboard?: TooltipKeyboardTrigger;
    modifier?: TooltipModifier;
    button?: TooltipPointerButton;
};
```

## TimelineTooltipPositionContext

```ts
export interface TimelineTooltipPositionContext<G extends TimelineGroupInput, T extends TimelineTaskInput> extends Tooltip<G, T> {
    pointerX: number;
    pointerY: number;
    taskX: number;
    taskY: number;
    taskWidth: number;
    taskHeight: number;
}
```

## TimelineTooltipAnchor

```ts
export interface TimelineTooltipAnchor {
    x: number;
    y: number;
    width?: number;
    height?: number;
    placement?: 'cursor' | 'top' | 'right' | 'bottom' | 'left';
}
```

## TimelineUiOverlayCollisionMode

```ts
export type TimelineUiOverlayCollisionMode = 'flip' | 'shift' | 'clamp' | 'none';
```

## ActionListItem

```ts
export interface ActionListItem {
    id?: string;
    type?: ActionListItemType;
    label?: string;
    description?: string;
    shortcut?: string;
    icon?: TimelineUiIconSource;
    value?: string | number | boolean;
    disabled?: boolean;
    selected?: boolean;
    checked?: boolean;
    tone?: 'neutral' | 'danger' | 'success' | 'warning' | 'info';
    items?: Array<ActionListItem>;
}
```

## TimelineUiOverlayAnchor

```ts
export interface TimelineUiOverlayAnchor extends Partial<TimelineUiOverlayRect> {
    kind?: 'root' | 'local' | 'pointer' | 'rect';
}
```

## TimelineOverlayInput

```ts
export type TimelineOverlayInput = OverlayInput;
```

## TimelineOverlayProps

```ts
export type TimelineOverlayProps = OverlayProps;
```

## TooltipPointerTrigger

```ts
export type TooltipPointerTrigger = 'hover' | 'click' | false;
```

## TooltipKeyboardTrigger

```ts
export type TooltipKeyboardTrigger = 'focus' | false;
```

## TooltipModifier

```ts
export type TooltipModifier = 'ctrl' | 'meta' | 'shift' | 'alt';
```

## TooltipPointerButton

```ts
export type TooltipPointerButton = 'left' | 'middle' | 'right';
```

## ActionListItemType

```ts
export type ActionListItemType = 'item' | 'separator' | 'group' | 'checkbox' | 'radio' | 'submenu';
```

## TimelineUiOverlayRect

```ts
export interface TimelineUiOverlayRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
```

## OverlayInput

```ts
export type OverlayInput = string | ({
    type?: string;
    id?: string;
    value?: unknown;
} & Record<string, unknown>);
```

## OverlayProps

```ts
export interface OverlayProps extends TimelineUiCommonProps, TimelineUiPartStyleOptions {
    open?: boolean;
    kind?: OverlayKind;
    placement?: TimelineUiOverlayPlacement;
    offset?: number;
    anchor?: TimelineUiOverlayAnchor;
    collision?: TimelineUiOverlayCollisionOptions;
    dismiss?: TimelineUiOverlayDismissMode;
    modal?: boolean;
    backdrop?: boolean;
    onOpenChange?: (open: boolean, event?: Event) => void;
}
```

## TimelineUiCommonProps

```ts
export interface TimelineUiCommonProps extends TimelineUiMotionOptions, TimelineUiStyleIdentityProps {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
    position?: TimelineUiPosition | TimelineUiLegacyPointPosition;
    inset?: TimelineUiInset;
    zIndex?: number;
    style?: TimelineUiInheritedTextStyle;
    color?: string;
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: TimelineUiFontWeight;
    fontStyle?: TimelineUiFontStyle;
    lineHeight?: number;
    background?: string;
    opacity?: number;
    border?: TimelineUiBorder;
    clip?: boolean;
    display?: TimelineUiStyleDisplay;
    padding?: TimelineUiSpacing;
    margin?: TimelineUiSpacing;
    accentColor?: string;
    trackColor?: string;
    thumbColor?: string;
    hoverBackground?: string;
    pressedBackground?: string;
    activeBackground?: string;
    disabled?: boolean;
    disabledOpacity?: number;
    sound?: TimelineUiSoundMap;
    cursor?: NovaCursorDeclaration;
    cursorContext?: NovaCursorContext;
    tooltip?: TooltipInput;
}
```

## TimelineUiPartStyleOptions

```ts
export interface TimelineUiPartStyleOptions {
    parts?: Record<string, TimelineUiPartStyle>;
}
```

## OverlayKind

```ts
export type OverlayKind = 'menu' | 'panel' | 'popover';
```

## TimelineUiOverlayDismissMode

```ts
export type TimelineUiOverlayDismissMode = boolean | {
    outside?: boolean;
    escape?: boolean;
};
```

## TimelineUiMotionOptions

```ts
export interface TimelineUiMotionOptions {
    motion?: TimelineUiMotionDeclaration;
}
```

## TimelineUiStyleIdentityProps

```ts
export interface TimelineUiStyleIdentityProps {
    className?: string | Array<string>;
    attrs?: Record<string, TimelineUiStyleAttrValue>;
}
```

## TimelineUiPosition

```ts
export type TimelineUiPosition = 'static' | 'relative' | 'absolute' | 'fixed';
```

## TimelineUiLegacyPointPosition

```ts
export interface TimelineUiLegacyPointPosition {
    x?: number;
    y?: number;
}
```

## TimelineUiInset

```ts
export type TimelineUiInset = number | TimelineUiInsetEdges;
```

## TimelineUiInheritedTextStyle

```ts
export interface TimelineUiInheritedTextStyle {
    color?: string;
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: TimelineUiFontWeight;
    fontStyle?: TimelineUiFontStyle;
    lineHeight?: number;
}
```

## TimelineUiFontWeight

```ts
export type TimelineUiFontWeight = NonNullable<NonNullable<NovaText['styles']>['font']>['weight'];
```

## TimelineUiFontStyle

```ts
export type TimelineUiFontStyle = 'normal' | 'italic';
```

## TimelineUiBorder

```ts
export interface TimelineUiBorder {
    color?: string;
    width?: number;
    radius?: number | TimelineUiBorderRadius;
}
```

## TimelineUiStyleDisplay

```ts
export type TimelineUiStyleDisplay = 'normal' | 'none';
```

## TimelineUiSpacing

```ts
export type TimelineUiSpacing = number | {
    all?: number;
} | {
    horizontal?: number;
    vertical?: number;
} | {
    left?: number;
    right?: number;
    top?: number;
    bottom?: number;
};
```

## TimelineUiSoundMap

```ts
export type TimelineUiSoundMap = Partial<Record<TimelineUiSoundEventName, NovaSoundCueInput>>;
```

## TooltipInput

```ts
export type TooltipInput = string | boolean | false | null | undefined | ({
    type?: string;
    value?: unknown;
} & object);
```

## TimelineUiPartStyle

```ts
export interface TimelineUiPartStyle {
    background?: string;
    color?: string;
    borderColor?: string;
    borderWidth?: number;
    borderRadius?: number;
    opacity?: number;
}
```

## TimelineUiMotionDeclaration

```ts
export type TimelineUiMotionDeclaration = false | TimelineUiMotionItem | Array<TimelineUiMotionItem>;
```

## TimelineUiStyleAttrValue

```ts
export type TimelineUiStyleAttrValue = string | number | boolean;
```

## TimelineUiInsetEdges

```ts
export interface TimelineUiInsetEdges {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
}
```

## TimelineUiBorderRadius

```ts
export interface TimelineUiBorderRadius {
    topLeft?: number;
    topRight?: number;
    bottomRight?: number;
    bottomLeft?: number;
}
```

## TimelineUiSoundEventName

```ts
export type TimelineUiSoundEventName = 'hover' | 'press' | 'change' | 'disabledPress';
```

## TimelineUiMotionItem

```ts
export type TimelineUiMotionItem = TimelineUiMotionPreset | TimelineUiMotionObject;
```

## TimelineUiMotionPreset

```ts
export type TimelineUiMotionPreset = 'fadeIn' | 'textColorPulse' | 'expandCollapse' | 'gapShift' | 'responsiveReflow' | 'hoverLine' | 'dragOverlay' | 'pressFeedback' | 'radialReveal' | 'dockMagnify' | 'slideFade' | 'maskFade' | 'shimmer' | 'bounce' | 'spin' | 'meterSweep' | 'thumbSpring' | 'activeIndicator' | 'stepAdvance';
```

## TimelineUiMotionObject

```ts
export type TimelineUiMotionObject = TimelineUiMotionConfig & ({
    name: TimelineUiMotionPreset;
    preset?: never;
} | {
    preset: TimelineUiMotionPreset;
    name?: never;
});
```

## TimelineUiMotionConfig

```ts
export interface TimelineUiMotionConfig {
    duration?: number;
    delay?: number;
    easing?: NovaMotionEasingName;
    repeat?: number | 'infinite';
    yoyo?: boolean;
    overwrite?: boolean;
    height?: number;
    angle?: number;
    opacity?: number;
    background?: string;
}
```
