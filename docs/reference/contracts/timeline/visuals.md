---
description: "@nova-lab/timeline 2.3.0-dev.66. Рецепты, профили и графика."
---

# Timeline · Рецепты, профили и графика

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

Импортируйте типы через `import type`. Внутренние имена раскрыты в [пояснениях](./helpers).

## defineTimelineTaskRecipe

Из `@nova-lab/timeline`.

```ts
export declare function defineTimelineTaskRecipe<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput, P = unknown>(recipe: TimelineTaskRecipe<G, T, P>): TimelineTaskRecipe<G, T>;
```

## TimelineAnnotationLabelRecipe

Из `@nova-lab/timeline`.

```ts
export interface TimelineAnnotationLabelRecipe<Entity> {
    text?: string | ((entity: Entity) => string | null | undefined);
    position?: TimelineAnnotationLabelPosition;
    offset?: number;
    color?: string;
    width?: number;
    height?: number;
    interaction?: TimelineAnnotationInteraction;
}
```

## TimelineBackgroundRecipe

Из `@nova-lab/timeline`.

```ts
export interface TimelineBackgroundRecipe<T extends TimelineTaskInput = TimelineTaskInput> extends TimelineTaskRecipe<TimelineGroupInput, T> {
}
```

## TimelineClusterVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineClusterVisualContext<T extends TimelineTaskInput> extends TimelineVisualContext {
    items: ReadonlyArray<T>;
    panel: 'main' | 'ungrouped';
}
```

## TimelineColumnVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineColumnVisualContext<G extends TimelineGroupInput> extends TimelineVisualContext {
    item: G | null;
    hasSelectedTask: boolean;
    selected: boolean;
    hovered: boolean;
    column: {
        id: string;
        title: string;
        width: number;
    };
    data: string;
}
```

## TimelineGroupColumnAdornment

Из `@nova-lab/timeline`.

`InternalTimelineGroupColumnAdornment` → [`TimelineGroupColumnAdornment`](./helpers#timelinegroupcolumnadornment)

```ts
export type TimelineGroupColumnAdornment<G extends TimelineGroupInput = TimelineGroupInput> = InternalTimelineGroupColumnAdornment<G>;
```

## TimelineGroupColumnPresentation

Из `@nova-lab/timeline`.

`InternalTimelineGroupColumnPresentation` → [`TimelineGroupColumnPresentation`](./helpers#timelinegroupcolumnpresentation)

```ts
export type TimelineGroupColumnPresentation<G extends TimelineGroupInput = TimelineGroupInput> = InternalTimelineGroupColumnPresentation<G>;
```

## TimelineGroupColumnPresentationValue

Из `@nova-lab/timeline`.

`InternalTimelineGroupColumnPresentationValue` → [`TimelineGroupColumnPresentationValue`](./helpers#timelinegroupcolumnpresentationvalue)

```ts
export type TimelineGroupColumnPresentationValue<G extends TimelineGroupInput, V> = InternalTimelineGroupColumnPresentationValue<G, V>;
```

## TimelineGroupHeaderVisual

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupHeaderVisual {
    primitives: ReadonlyArray<TimelineVisualPrimitive>;
    actions?: ReadonlyArray<TimelineGroupHeaderAction>;
}
```

## TimelineGroupHeaderVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupHeaderVisualContext<G extends TimelineGroupInput> extends TimelineColumnVisualContext<G> {
    sort: TimelineGroupColumnSortContext & {
        variants: ReadonlyArray<Pick<TimelineGroupSortVariant<G>, 'id' | 'label' | 'icon'>>;
    };
}
```

## TimelineGroupRowPresentation

Из `@nova-lab/timeline`.

```ts
export interface TimelineGroupRowPresentation<G extends TimelineGroupInput> {
    mode: 'full-width';
    label: string;
    background?: string;
    content?: (context: TimelineGroupRowContentContext<G>) => ReadonlyArray<TimelineVisualPrimitive> | undefined;
}
```

## TimelineLinkRecipe

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkRecipe<L extends TimelineLinkInput = TimelineLinkInput> {
    stroke?: string | ((link: L) => string);
    width?: number;
    selectedStroke?: string | ((link: L) => string);
    selectedWidth?: number;
    hoveredStroke?: string | ((link: L) => string);
    hoveredWidth?: number;
    handleFill?: string;
    handleStroke?: string;
    handleSize?: number;
    routeHandleFill?: string;
    routeHandleStroke?: string;
    routeHandleSize?: number;
    selectable?: TimelineAnnotationSelectable;
    editable?: TimelineLinkEditable;
    ports?: TimelinePortInput;
    pattern?: TimelineLinkPattern;
    dash?: Array<number>;
    dotSpacing?: number;
    cap?: 'butt' | 'round' | 'square';
    markerStart?: 'none' | 'arrow' | 'diamond' | 'circle';
    markerEnd?: 'none' | 'arrow' | 'diamond' | 'circle';
    routing?: TimelineLinkRoutingRecipe;
    label?: TimelineAnnotationLabelRecipe<L>;
    interaction?: TimelineAnnotationInteraction;
}
```

## TimelineLinkRoutingRecipe

Из `@nova-lab/timeline`.

```ts
export interface TimelineLinkRoutingRecipe {
    type?: TimelineLinkRoutingType;
    fromPort?: string;
    toPort?: string;
    elbow?: {
        mode: 'ratio' | 'offset';
        value: number;
    };
    curvature?: number;
    controlOffset?: number;
    cornerRadius?: number;
    avoid?: 'none' | 'visible-tasks';
    bundle?: {
        enabled: boolean;
        tolerancePx?: number;
    };
}
```

## TimelineMarkerVisual

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerVisual {
    startStroke?: TimelineMarkerStroke;
    endStroke?: TimelineMarkerStroke;
    startLabel?: TimelineMarkerLabelAppearance;
    endLabel?: TimelineMarkerLabelAppearance;
    fill?: string | {
        type: 'linear-gradient';
        from: string;
        to: string;
        angle: number;
    } | {
        type: 'stripe';
        color: string;
        background: string;
        width: number;
        angle: number;
    };
    opacity?: number;
}
```

## TimelinePointRecipe

Из `@nova-lab/timeline`.

```ts
export interface TimelinePointRecipe<P extends TimelinePointInput = TimelinePointInput> {
    shape?: TimelinePointShape;
    size?: number;
    fill?: string | ((point: P) => string);
    stroke?: string | ((point: P) => string);
    strokeWidth?: number;
    selectedFill?: string | ((point: P) => string);
    selectedStroke?: string | ((point: P) => string);
    selectedStrokeWidth?: number;
    hoveredFill?: string | ((point: P) => string);
    hoveredStroke?: string | ((point: P) => string);
    hoveredStrokeWidth?: number;
    handleFill?: string;
    handleStroke?: string;
    handleSize?: number;
    selectable?: TimelineAnnotationSelectable;
    editable?: TimelinePointEditable;
    ports?: TimelinePortInput;
    icon?: string | ((point: P) => string | null | undefined);
    label?: TimelineAnnotationLabelRecipe<P>;
    interaction?: TimelineAnnotationInteraction;
    hitArea?: {
        padding?: number;
    };
}
```

## TimelineProfileSelectionOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineProfileSelectionOptions<E> {
    by?: TimelineProfileSelector<E>;
    default?: string;
}
```

## TimelineProfilesOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineProfilesOptions<_G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput, P extends TimelinePointInput = TimelinePointInput, L extends TimelineLinkInput = TimelineLinkInput> {
    tasks?: TimelineProfileSelectionOptions<T>;
    backgrounds?: TimelineProfileSelectionOptions<T>;
    points?: TimelineProfileSelectionOptions<P>;
    links?: TimelineProfileSelectionOptions<L>;
}
```

## TimelineRecipeValue

Из `@nova-lab/timeline`.

```ts
export type TimelineRecipeValue<G extends TimelineGroupInput, T extends TimelineTaskInput, V, P = unknown> = V | ((ctx: TimelineTaskRecipeContext<G, T, P>) => V);
```

## TimelineScrollbarRenderer

Из `@nova-lab/timeline`.

```ts
export type TimelineScrollbarRenderer = (context: TimelineScrollbarVisualContext) => ReadonlyArray<TimelineVisualPrimitive>;
```

## TimelineScrollbarVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineScrollbarVisualContext {
    part: 'horizontal' | 'mainVertical' | 'ungroupedVertical';
    /** Track and thumb coordinates are local to the scrollbar node. */
    track: TimelineVisualRect;
    thumb: TimelineVisualRect;
    /** Milliseconds for horizontal, pixels for vertical scrollbars. */
    value: number;
    max: number;
    viewportSize: number;
    contentSize: number;
    hovered: boolean;
    dragging: boolean;
    resizeEdge: 'start' | 'end' | null;
    resizeStartEnabled: boolean;
    resizeEndEnabled: boolean;
    trackVisible: boolean;
    trackOpacity: number;
    thumbOpacity: number;
}
```

## TimelineShadowVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineShadowVisualContext<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineTaskVisualContext<G, T> {
    startTime: number;
    endTime: number;
    mode: TaskShadowMode;
    isMeta: boolean;
}
```

## TimelineTaskProfileBy

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskProfileBy<T extends TimelineTaskInput = TimelineTaskInput> = keyof T | TimelineTaskProfileResolver<T>;
```

## TimelineTaskProfileContract

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskProfileContract {
    fastPath?: TimelineTaskProfileFastPathContract;
    order?: TimelineTaskProfileOrderContract;
    batching?: {
        dynamicHash?: 'content' | 'skip';
        staticHash?: 'content' | 'skip';
    };
    dependencies?: TimelineTaskProfileDependencies;
}
```

## TimelineTaskProfileDependencies

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskProfileDependencies {
    geometry?: boolean;
    data?: boolean;
    viewport?: boolean;
    selection?: boolean;
    search?: boolean;
    text?: boolean;
    options?: boolean;
}
```

## TimelineTaskProfileFastPathContract

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskProfileFastPathContract = 'optional' | 'required';
```

## TimelineTaskProfileOrderContract

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskProfileOrderContract = 'safe' | 'non-overlap';
```

## TimelineTaskProfileResolver

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskProfileResolver<T extends TimelineTaskInput = TimelineTaskInput> = (task: T) => string | null | undefined;
```

## TimelineTaskProfilesOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskProfilesOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    defaultProfileId: string;
    resolveProfile?: (task: T) => string | null | undefined;
    profiles: Record<string, TimelineTaskRenderProfile<G, T>>;
}
```

## TimelineTaskRecipe

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskRecipe<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    recipeId?: string;
    hitTest?: (context: TimelineTaskRecipeContext<G, T, P>, x: number, y: number) => string | null;
    prepare?: (ctx: TimelineTaskRecipePrepareContext<G, T>) => P;
    rects?: ReadonlyArray<TimelineRectRecipe<G, T, P>>;
    stripes?: ReadonlyArray<TimelineStripeRecipe<G, T, P>>;
    borders?: ReadonlyArray<TimelineBorderRecipe<G, T, P>>;
    icons?: ReadonlyArray<TimelineIconRecipe<G, T, P>>;
    labels?: ReadonlyArray<TimelineLabelRecipe<G, T, P>>;
}
```

## TimelineTaskRecipeContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskRecipeContext<G extends TimelineGroupInput, T extends TimelineTaskInput, P = unknown> {
    readonly task: TimelineTask<G, T>;
    readonly item: T;
    readonly group: TimelineGroup<G, T> | null;
    readonly api: TimelineChartApi;
    readonly styles: TimelineStyleTokenResolver;
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    readonly prepared: P;
}
```

## TimelineTaskRecipePrepareContext

Из `@nova-lab/timeline`.

```ts
export type TimelineTaskRecipePrepareContext<G extends TimelineGroupInput, T extends TimelineTaskInput> = Omit<TimelineTaskRecipeContext<G, T>, 'prepared'>;
```

## TimelineTaskRenderingDiagnostics

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskRenderingDiagnostics {
    cacheHits: number;
    cacheMisses: number;
    taskPlanInvalidationKind: string;
    taskPlanReuseMode: TimelineTaskPlanReuseMode;
    batchHashSkipped: number;
    batchHashMs: number;
    taskPlanCacheHits: number;
    taskPlanCacheMisses: number;
    profileErrors: Record<string, string>;
    orderMismatchCount: number;
    droppedLodItems: number;
    droppedInactiveItems: number;
    droppedRenderingItems: number;
    droppedTextItems: number;
    visibleLabels: number;
    droppedLabelsByWidth: number;
    droppedLabelsByHeight: number;
    droppedLabelsByBudget: number;
    textAtlasHits: number;
    textAtlasMisses: number;
    textRasterBudgetMs: number;
    rawTextItems: number;
    textItems: number;
    schemaItems: number;
    batches: number;
    deferredActive: boolean;
    deferredMode: TimelineTextDeferredRenderingMode | null;
    blockCount: number;
    plannedItems: number;
    plannerTotalMs: number;
    plannerSchemaMs: number;
    plannerPrepareMs: number;
    plannerSortMs: number;
    plannerPushMs: number;
    renderPassCount: number;
    renderPassSemanticCount: number;
    renderPassOrderedCount: number;
    renderPassDirtyIndices: number;
    renderPassContentVersionChanges: number;
    renderPassItems: Record<string, number>;
    densityLodClusters: number;
    densityLodTasks: number;
    densityLodRects: number;
    overlapOrderedBlocks: number;
    overlapOrderedComponents: number;
    overlapOrderedFallbackItems: number;
    overlapOrderPlannerMs: number;
    gpuTaskInstancesActive: boolean;
    gpuTaskInstancesCount: number;
    gpuTaskInstanceUploads: number;
    gpuTaskInstanceUpdatedSlots: number;
    gpuTaskInstanceFallbackReason: string | null;
    gpuTaskInstanceDrawMs: number;
}
```

## TimelineTaskRenderProfile

Из `@nova-lab/timeline`.

`InternalTimelineTaskRenderProfile` → [`TimelineTaskRenderProfile`](./helpers#timelinetaskrenderprofile)

```ts
export type TimelineTaskRenderProfile<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<InternalTimelineTaskRenderProfile<G, T>, 'schema' | 'variants'> & {
    recipe: TimelineTaskRecipe<G, T>;
    contract?: TimelineTaskProfileContract;
    selectionHighlight?: false | TimelineTaskSelectionHighlightStyle<G, T>;
    variants?: Array<TimelineTaskRenderProfileVariant<G, T>>;
};
```

## TimelineTaskRenderProfileVariant

Из `@nova-lab/timeline`.

`InternalTimelineTaskRenderProfileVariant` → [`TimelineTaskRenderProfileVariant`](./helpers#timelinetaskrenderprofilevariant)

```ts
export type TimelineTaskRenderProfileVariant<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<InternalTimelineTaskRenderProfileVariant<G, T>, 'schema' | 'recipe'> & {
    recipe: TimelineTaskRecipe<G, T>;
};
```

## TimelineTaskVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTaskVisualContext<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineVisualContext {
    item: T;
    group: G | null;
    children: ReadonlyArray<T>;
    rowIndex: number;
    taskHeight: number;
    groupHeight: number | null;
    selected: boolean;
}
```

## TimelineTextDeferredRenderingMode

Из `@nova-lab/timeline`.

```ts
export type TimelineTextDeferredRenderingMode = 'text-off' | 'body-only';
```

## TimelineTextDeferredRenderingOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTextDeferredRenderingOptions {
    enabled: boolean;
    mode?: TimelineTextDeferredRenderingMode;
    trigger?: 'viewport' | 'zoom';
    idleMs?: number;
}
```

## TimelineTextRenderMode

Из `@nova-lab/timeline`.

```ts
export type TimelineTextRenderMode = 'auto' | 'run-atlas' | 'glyph-atlas' | 'msdf';
```

## TimelineTimeScalePresentation

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeScalePresentation {
    background?: string;
    majorBackground?: string;
    minorBackground?: string;
    weekendBackground?: string;
    /** Palette applied to the major periods in the bands preset. An empty array disables automatic coloring. */
    bandColors?: readonly string[];
    /** Explicit, non-overlapping intervals in the bands preset. */
    bandRanges?: readonly TimelineTimeScaleBandRange[];
    /** Shows minor labels on the ticks ruler. */
    showMinorLabels?: boolean;
    majorText?: string;
    minorText?: string;
    majorLine?: string;
    minorLine?: string;
    fontFamily?: string;
    majorFontSize?: number;
    minorFontSize?: number;
}
```

## TimelineTimeScaleRenderContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeScaleRenderContext {
    width: number;
    height: number;
    start: number;
    end: number;
    locale: string;
    timezone: string;
    format: TimeScaleFormat;
    zoomLevel?: Readonly<TimelineTimeScaleZoomLevel>;
    majorTicks: ReadonlyArray<TimelineTimeScaleTick>;
    minorTicks: ReadonlyArray<TimelineTimeScaleTick>;
    timeToPx: (time: number) => number;
}
```

## TimelineTooltipRenderContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipRenderContext {
    x: number;
    y: number;
    width: number;
    height: number;
    placement: NonNullable<TimelineTooltipAnchor['placement']>;
    canvasWidth: number;
    canvasHeight: number;
}
```

## TimelineTooltipVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipVisualContext<G extends TimelineGroupInput, T extends TimelineTaskInput> extends TimelineVisualContext {
    item: T;
    group: G | null;
    pointerX: number;
    pointerY: number;
}
```

## TimelineUngroupedEmptyAreaRenderer

Из `@nova-lab/timeline`.

```ts
export type TimelineUngroupedEmptyAreaRenderer = (context: TimelineUngroupedEmptyAreaContext) => ReadonlyArray<TimelineVisualPrimitive>;
```

## TimelineVisualContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineVisualContext {
    x: number;
    y: number;
    width: number;
    height: number;
    api: Pick<TimelineChartApi, 'timeToPx' | 'pxToTime'>;
}
```

## TimelineVisualLayer

Из `@nova-lab/timeline`.

```ts
export interface TimelineVisualLayer {
    id: string;
    anchor?: 'root.background' | 'chart.beforeGrid' | 'chart.afterGrid' | 'chart.beforeTasks' | 'chart.afterTasks' | 'timescale.overlay' | 'groups.overlay' | 'root.overlay';
    order?: number;
    clip?: 'none' | 'chart' | 'tasks' | 'timescale' | 'ungrouped' | 'root';
    render: TimelineVisualRenderer<TimelineVisualContext>;
}
```

## TimelineVisualPrimitive

Из `@nova-lab/timeline`.

```ts
export type TimelineVisualPrimitive = {
    type: 'rect';
    x: number;
    y: number;
    width: number;
    height: number;
    color: string | NovaAssetRef<'fill'>;
    radius?: number;
    opacity?: number;
} | {
    type: 'border';
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
    lineWidth?: number;
    radius?: number;
    dash?: [number, number];
} | {
    type: 'circle';
    x: number;
    y: number;
    radius: number;
    color: string;
    opacity?: number;
} | {
    type: 'line';
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    color: string;
    lineWidth?: number;
    dash?: Array<number>;
} | {
    type: 'text';
    x: number;
    y: number;
    width: number;
    height: number;
    text: string;
    color: string;
    font?: NovaTextFont;
    align?: NovaTextAlign;
    ellipsis?: boolean;
    lineHeight?: number;
} | {
    type: 'image';
    x: number;
    y: number;
    width: number;
    height: number;
    source: CanvasImageSource | NovaAssetRef<'icon' | 'image'> | string;
    opacity?: number;
};
```

## TimelineVisualProfilesOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineVisualProfilesOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput, P extends TimelinePointInput = TimelinePointInput, L extends TimelineLinkInput = TimelineLinkInput> {
    backgroundProfileBy?: (background: T) => string | null | undefined;
    pointProfileBy?: (point: P) => string | null | undefined;
    linkProfileBy?: (link: L) => string | null | undefined;
    backgroundProfiles?: Record<string, TimelineTaskRecipe<G, T> | TimelineBackgroundRecipe<T>>;
    pointProfiles?: Record<string, TimelinePointRecipe<P>>;
    linkProfiles?: Record<string, TimelineLinkRecipe<L>>;
}
```

## TimelineVisualRect

Из `@nova-lab/timeline`.

```ts
export interface TimelineVisualRect {
    x: number;
    y: number;
    width: number;
    height: number;
}
```

## TimelineVisualRenderer

Из `@nova-lab/timeline`.

```ts
export type TimelineVisualRenderer<C> = (context: C) => ReadonlyArray<TimelineVisualPrimitive>;
```

## TimelineVisuals

Из `@nova-lab/timeline`.

```ts
export interface TimelineVisuals<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    taskGroup?: TimelineVisualRenderer<TimelineTaskVisualContext<G, T>>;
    cluster?: TimelineVisualRenderer<TimelineClusterVisualContext<T>>;
    shadow?: TimelineVisualRenderer<TimelineShadowVisualContext<G, T>>;
    groupColumn?: TimelineVisualRenderer<TimelineColumnVisualContext<G>>;
    groupColumnHeader?: (context: TimelineGroupHeaderVisualContext<G>) => ReadonlyArray<TimelineVisualPrimitive> | TimelineGroupHeaderVisual | undefined;
    tooltip?: TimelineVisualRenderer<TimelineTooltipVisualContext<G, T>>;
}
```
