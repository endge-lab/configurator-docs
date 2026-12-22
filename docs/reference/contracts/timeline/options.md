---
description: "@nova-lab/timeline 2.3.0-dev.66. Настройки, плагины и шкала времени."
---

# Timeline · Настройки, плагины и шкала времени

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

Импортируйте типы через `import type`. Внутренние имена раскрыты в [пояснениях](./helpers).

## createTimelineTimeScaleLabelFormatter

Из `@nova-lab/timeline`.

```ts
export declare function createTimelineTimeScaleLabelFormatter(template: string, locale: string, timezone: string): (timestamp: number) => string;
```

## CustomTime

Из `@nova-lab/timeline`.

```ts
export type CustomTime = {
    color: string;
    width: number;
    dashPattern?: [number, number];
    label?: {
        text: string;
        position?: 'top' | 'bottom';
        color?: string;
        background?: string;
        border?: {
            color?: string;
            width?: number;
            radius?: number;
        };
        align?: {
            horizontal?: 'left' | 'center' | 'right';
            vertical?: 'top' | 'middle' | 'bottom';
        };
    };
    cover?: {
        position?: 'left' | 'right' | 'both';
        background: string;
    };
} & ({
    time: number;
    x?: never;
} | {
    x: number;
    time?: never;
});
```

## GridConfig

Из `@nova-lab/timeline`.

```ts
export type GridConfig = {
    type: 'plain';
    horizontal: {
        color: string;
        width: number;
    };
    vertical: {
        major: {
            color: string;
            width: number;
        };
        minor: {
            color: string;
            width: number;
        };
    };
} | {
    type: 'striped';
    horizontal: {
        color: string;
        width: number;
        accent: string;
    };
    vertical: {
        major: {
            color: string;
            width: number;
        };
        minor: {
            color: string;
            width: number;
        };
        accent: string;
    };
};
```

## normalizeTimelineTimeScaleZoomLevels

Из `@nova-lab/timeline`.

```ts
export declare function normalizeTimelineTimeScaleZoomLevels(value: unknown): TimelineTimeScaleZoomLevel[];
```

## TimelineActionListItem

Из `@nova-lab/timeline`.

```ts
export interface TimelineActionListItem {
    id?: string;
    type?: 'item' | 'separator' | 'group' | 'checkbox' | 'radio' | 'submenu';
    label?: string;
    description?: string;
    shortcut?: string;
    icon?: string | CanvasImageSource | null;
    value?: string | number | boolean;
    disabled?: boolean;
    selected?: boolean;
    checked?: boolean;
    tone?: 'neutral' | 'danger' | 'success' | 'warning' | 'info';
    items?: Array<TimelineActionListItem>;
}
```

## TimelineAdaptiveDprOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineAdaptiveDprOptions {
    enabled: boolean;
    minDpr?: number;
    maxDpr?: number;
    targetFps?: number;
}
```

## TimelineAnnotationDiagnostics

Из `@nova-lab/timeline`.

```ts
export interface TimelineAnnotationDiagnostics {
    annotationsActive: boolean;
    pointsRendered: number;
    linksRendered: number;
    linkRouteCacheHits: number;
    linkRouteWorkerJobs: number;
    linkRoutePending: number;
    annotationGpuUploads: number;
    annotationDirtyRanges: number;
    customFallbacks: number;
    sseAnnotationUpdates: number;
}
```

## TimelineAnnotationInteraction

Из `@nova-lab/timeline`.

```ts
export type TimelineAnnotationInteraction = 'none' | 'select-task' | 'select-background' | 'select-point' | 'select-link' | 'custom';
```

## TimelineAnnotationLabelPosition

Из `@nova-lab/timeline`.

```ts
export type TimelineAnnotationLabelPosition = 'left' | 'right' | 'top' | 'bottom' | 'center' | 'auto';
```

## TimelineAnnotationOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineAnnotationOptions {
    enabled: boolean;
    ports?: {
        tasks?: TimelinePortInput;
        points?: TimelinePortInput;
        invalid?: 'hide-link' | 'fallback-nearest' | 'warn';
    };
    points: {
        enabled: boolean;
        visibility?: TimelinePointVisibilityPolicy;
        selectable?: TimelineAnnotationSelectable;
        editable?: TimelinePointEditable;
    };
    links: {
        enabled: boolean;
        visibility?: TimelineLinkVisibilityPolicy;
        selectable?: TimelineAnnotationSelectable;
        editable?: TimelineLinkEditable;
    };
    routing: {
        mode: 'auto' | 'main-thread' | 'worker';
        pending: 'stale' | 'hide';
        hideDuringInteraction: boolean;
        viewportPaddingPx: number;
        zoomBucketPx: number;
    };
}
```

## TimelineAnnotationSelectable

Из `@nova-lab/timeline`.

```ts
export type TimelineAnnotationSelectable = boolean | {
    enabled?: boolean;
    multiple?: boolean;
    mode?: 'replace' | 'append' | 'toggle';
};
```

## TimelineAnnotationViewport

Из `@nova-lab/timeline`.

```ts
export interface TimelineAnnotationViewport {
    left: number;
    right: number;
    top: number;
    bottom: number;
}
```

## TimelineArea

Из `@nova-lab/timeline`.

```ts
export type TimelineArea = 'chart' | 'task' | 'background' | 'group' | 'ungrouped' | 'group-header' | 'task-group';
```

## TimelineBlock

Из `@nova-lab/timeline`.

```ts
export type TimelineBlock<G extends TimelineGroupInput, T extends TimelineTaskInput> = TimelineTask<G, T> | TimelineCluster<G, T>;
```

## TimelineCluster

Из `@nova-lab/timeline`.

```ts
export interface TimelineCluster<G extends TimelineGroupInput, T extends TimelineTaskInput> extends IndexCollectionEntity<TimelineChartEntityID>, TimelineContext<G, T> {
    tasks: Array<TimelineTask<G, T>>;
    cluster: true;
    panel: 'main' | 'ungrouped';
    x: number;
    y: number;
    width: number;
    height: number;
}
```

## TimelineDragShadowStyle

Из `@nova-lab/timeline`.

```ts
export interface TimelineDragShadowStyle {
    fill?: string;
    opacity?: number;
    radius?: number;
    outline?: false | TimelineOutlineStyle;
}
```

## TimelineHistoryCaptureOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryCaptureOptions {
    user?: boolean;
    api?: boolean;
    external?: boolean;
}
```

## TimelineHistoryKeyboardOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryKeyboardOptions {
    enabled?: boolean;
    undo?: string | Array<string>;
    redo?: string | Array<string>;
}
```

## TimelineHistoryMode

Из `@nova-lab/timeline`.

```ts
export type TimelineHistoryMode = 'auto' | 'record' | 'skip';
```

## TimelineHistoryMutationMeta

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryMutationMeta {
    history?: TimelineHistoryMode | boolean;
    source?: TimelineHistorySource;
    label?: string;
    mergeKey?: string;
    event?: Event;
}
```

## TimelineHistoryOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryOptions {
    enabled?: boolean;
    limit?: number;
    capture?: TimelineHistoryCaptureOptions;
    keyboard?: false | TimelineHistoryKeyboardOptions;
    mergeWindowMs?: number;
}
```

## TimelineHistoryPatch

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryPatch<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    data?: TimelineRootData<G, T>;
    add?: TimelineRootData<G, T>;
    update?: TimelineRootUpdateData<G, T>;
    remove?: TimelineRootRemoveData;
}
```

## TimelineHistorySource

Из `@nova-lab/timeline`.

```ts
export type TimelineHistorySource = 'user' | 'api' | 'external' | 'history';
```

## TimelineHistoryState

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryState {
    canUndo: boolean;
    canRedo: boolean;
    undoCount: number;
    redoCount: number;
    paused: boolean;
}
```

## TimelineHistorySummary

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistorySummary {
    groups: number;
    tasks: number;
    backgrounds: number;
    points: number;
    links: number;
}
```

## TimelineHistoryTransaction

Из `@nova-lab/timeline`.

```ts
export interface TimelineHistoryTransaction<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    id?: string;
    label?: string;
    source: TimelineHistorySource;
    mergeKey?: string;
    createdAt?: number;
    forward: TimelineHistoryPatch<G, T>;
    inverse: TimelineHistoryPatch<G, T>;
    summary: TimelineHistorySummary;
}
```

## TimelineInteractionKeyCombo

Из `@nova-lab/timeline`.

```ts
export interface TimelineInteractionKeyCombo {
    key?: string;
    ctrl?: boolean;
    alt?: boolean;
    shift?: boolean;
    meta?: boolean;
    fn?: boolean;
}
```

## TimelineInteractionModifier

Из `@nova-lab/timeline`.

```ts
export type TimelineInteractionModifier = TimelineInteractionModifierName | TimelineInteractionKeyCombo;
```

## TimelineInteractionModifierName

Из `@nova-lab/timeline`.

```ts
export type TimelineInteractionModifierName = 'none' | 'Ctrl' | 'Meta' | 'Shift' | 'Alt' | 'Fn';
```

## TimelineInteractionOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineInteractionOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    tasks: {
        drag: Record<TimelineTaskDragAction, TimelineTaskDragInteractionConfig>;
        dragAppearance?: TimelineTaskDragAppearanceOptions<G, T> | null;
    };
    points: {
        drag: Record<TimelinePointDragAction, TimelinePointDragInteractionConfig>;
    };
    links: {
        drag: Record<TimelineLinkDragAction, TimelineLinkDragInteractionConfig>;
        click: {
            addRoutePoint: TimelineClickInteractionConfig;
            removeRoutePoint: TimelineKeyboardInteractionConfig;
        };
    };
}
```

## TimelineInterval

Из `@nova-lab/timeline`.

```ts
export interface TimelineInterval {
    groupId: TimelineChartEntityID | null;
    start: number;
    end: number;
    rowIndex: number;
}
```

## TimelineInvalidationKind

Из `@nova-lab/timeline`.

```ts
export type TimelineInvalidationKind = 'data' | 'options' | 'layout' | 'range' | 'mainScrollY' | 'ungroupedScrollY' | 'selection' | 'groupHover' | 'search' | 'custom';
```

## TimelineKeyboardInteractionConfig

Из `@nova-lab/timeline`.

```ts
export interface TimelineKeyboardInteractionConfig {
    enabled: boolean;
    trigger: 'keyboard';
    keys: Array<string>;
    modifiers: Array<TimelineInteractionModifier>;
    area: TimelineLinkInteractionArea;
}
```

## TimelineMarker

Из `@nova-lab/timeline`.

```ts
export type TimelineMarker<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = (TimelineMarkerBase<G, T> & {
    kind: 'line' | 'fixed-line';
    time: number;
}) | (TimelineMarkerBase<G, T> & {
    kind: 'range' | 'fixed-interval';
    startTime: number;
    endTime: number;
}) | (TimelineMarkerBase<G, T> & {
    kind: 'relative-interval';
    hours: number;
}) | (TimelineMarkerBase<G, T> & {
    kind: 'today';
});
```

## TimelineMarkerArea

Из `@nova-lab/timeline`.

```ts
export type TimelineMarkerArea = 'main' | 'ungrouped' | 'both';
```

## TimelineMarkerBase

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerBase<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    readonly __timelineTypes?: {
        group: G;
        task: T;
    };
    id: string;
    visual?: TimelineMarkerVisual;
    data?: Readonly<Record<string, unknown>>;
    color?: string;
    label?: string;
    lineWidth?: number;
    lineStyle?: 'solid' | 'dashed';
    enabled?: boolean;
    closable?: boolean;
    area?: TimelineMarkerArea;
    cover?: TimelineMarkerCover;
    placement?: TimelineMarkerPlacement;
}
```

## TimelineMarkerClosableOptions

Из `@nova-lab/timeline`.

```ts
export type TimelineMarkerClosableOptions = boolean | {
    line?: boolean;
    range?: boolean;
    today?: boolean;
};
```

## TimelineMarkerCover

Из `@nova-lab/timeline`.

```ts
export type TimelineMarkerCover = Array<TimelineMarkerCoverPosition> | TimelineMarkerCoverOptions;
```

## TimelineMarkerCoverOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerCoverOptions {
    positions?: Array<TimelineMarkerCoverPosition>;
    position?: TimelineMarkerCoverPosition | 'both';
    background?: string;
    color?: string;
    opacity?: number;
    area?: 'tasks' | 'chart' | 'root';
}
```

## TimelineMarkerCoverPosition

Из `@nova-lab/timeline`.

```ts
export type TimelineMarkerCoverPosition = 'left' | 'right' | 'inside';
```

## TimelineMarkerCreateOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerCreateOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> extends Omit<TimelineMarkerBase<G, T>, 'id'> {
    id?: string;
    kind?: 'line' | 'fixed-line' | 'range' | 'fixed-interval';
    durationMs?: number;
}
```

## TimelineMarkerInput

Из `@nova-lab/timeline`.

```ts
export type TimelineMarkerInput<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = TimelineMarker<G, T> extends infer Marker ? Marker extends TimelineMarker<G, T> ? Omit<Marker, 'id'> & {
    id?: string;
} : never : never;
```

## TimelineMarkerLabelAppearance

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerLabelAppearance {
    preset: 'hidden' | 'text' | 'badge' | 'dot' | 'diamond' | 'square' | 'triangle';
    text?: string;
    color?: string;
    background?: string;
    /** Legacy horizontal alignment, used when offsetX is omitted. */
    position?: 'top' | 'right';
    /** Horizontal distance from the marker line to the center, in pixels. */
    offsetX?: number;
    /** Vertical distance from the label row center, positive downwards, in pixels. */
    offsetY?: number;
    /** Circle diameter, shape extent, or text font size, in pixels. */
    size?: number;
}
```

## TimelineMarkerModifier

Из `@nova-lab/timeline`.

```ts
export type TimelineMarkerModifier = 'ctrl' | 'meta' | 'shift' | 'alt' | 'option';
```

## TimelineMarkerPlacement

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerPlacement {
    line?: {
        from?: string;
        to?: string;
    };
    label?: {
        anchor?: string;
        align?: 'left' | 'center' | 'right';
        offsetX?: number;
        offsetY?: number;
    };
    range?: {
        area?: 'tasks' | 'chart' | 'root';
        opacity?: number;
    };
}
```

## TimelineMarkersController

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkersController<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    readonly createIntent: TimelineMarkerCreateOptions<G, T> | null;
    add(marker: TimelineMarkerInput<G, T>): string;
    addLine(marker: Omit<Extract<TimelineMarkerInput<G, T>, {
        kind: 'line' | 'fixed-line';
    }>, 'kind'> & {
        kind?: 'line' | 'fixed-line';
    }): string;
    addRange(marker: Omit<Extract<TimelineMarkerInput<G, T>, {
        kind: 'range' | 'fixed-interval';
    }>, 'kind'> & {
        kind?: 'range' | 'fixed-interval';
    }): string;
    addToday(marker?: Omit<Extract<TimelineMarkerInput<G, T>, {
        kind: 'today';
    }>, 'kind'> & {
        kind?: 'today';
    }): string;
    startCreate(marker?: TimelineMarkerCreateOptions<G, T>): void;
    cancelCreate(): void;
    get(id: string): TimelineMarker<G, T> | null;
    all(): Array<TimelineMarker<G, T>>;
    remove(id: string): boolean;
    clear(): void;
    replace(markers: Array<TimelineMarkerInput<G, T>>): void;
    update(id: string, patch: Partial<TimelineMarkerInput<G, T>>): boolean;
}
```

## TimelineMarkersPluginOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkersPluginOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    id?: string;
    value?: Array<TimelineMarker<G, T>>;
    defaultValue?: Array<TimelineMarkerInput<G, T>>;
    controller?: TimelineMarkersController<G, T>;
    onChange?: (markers: Array<TimelineMarker<G, T>>) => void;
    persistence?: {
        read: () => Array<TimelineMarker<G, T>>;
        write: (markers: Array<TimelineMarker<G, T>>) => void;
    };
    create?: {
        enabled?: boolean;
        area?: 'timescale';
        minDragPx?: number;
        appearance?: Pick<TimelineMarkerBase<G, T>, 'label' | 'color' | 'lineWidth' | 'lineStyle' | 'closable' | 'area'>;
        modifier?: TimelineMarkerModifier | Array<TimelineMarkerModifier>;
        modifiers?: Array<TimelineMarkerModifier>;
        button?: 'left' | 'middle' | 'right';
        /** Overrides the built-in button and modifier check. May also be called for hover. */
        matchesPointer?: (event: MouseEvent) => boolean;
        resolvePointer?: (event: MouseEvent) => TimelineMarkerCreateOptions<G, T> | undefined;
        resolvePointerArea?: (event: MouseEvent) => TimelineMarkerArea | undefined;
    };
    today?: {
        updateIntervalMs?: number;
    };
    labels?: {
        mode?: 'adaptive' | 'full' | 'compact' | 'hover-only' | 'hidden';
    };
    placement?: TimelineMarkerPlacement;
    bodyLayer?: TimelinePluginLayerPlacement;
    labelLayer?: TimelinePluginLayerPlacement;
    closable?: TimelineMarkerClosableOptions;
    canRemove?: (marker: TimelineMarker<G, T>) => boolean;
    beforeCreate?: (marker: TimelineMarker<G, T>) => boolean | Promise<boolean>;
    color?: string;
    intervalColor?: string;
    lineWidth?: number;
}
```

## TimelineMarkerStroke

Из `@nova-lab/timeline`.

```ts
export interface TimelineMarkerStroke {
    color: string;
    width: number;
    style: 'solid' | 'dashed';
}
```

## TimelineMinimapMode

Из `@nova-lab/timeline`.

```ts
export type TimelineMinimapMode = 'density' | 'blocks';
```

## TimelineMinimapPlacement

Из `@nova-lab/timeline`.

```ts
export type TimelineMinimapPlacement = 'right' | 'left' | false;
```

## TimelineMinimapPluginOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMinimapPluginOptions {
    id?: string;
    placement?: TimelineMinimapPlacement;
    width?: number;
    mode?: TimelineMinimapMode;
    range?: TimelineMinimapRangeMode | TimelineMinimapRangeOptions;
    viewport?: boolean;
    interactive?: boolean;
    edgeMarkers?: boolean;
    background?: string;
    taskColor?: string;
    taskBackgroundColor?: string;
    viewportColor?: string;
    viewportBorderColor?: string;
}
```

## TimelineMinimapRangeMode

Из `@nova-lab/timeline`.

```ts
export type TimelineMinimapRangeMode = 'full' | 'data' | 'context' | 'viewport-context';
```

## TimelineMinimapRangeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineMinimapRangeOptions {
    mode?: TimelineMinimapRangeMode;
    paddingRatio?: number;
    verticalBufferRatio?: number;
    minDurationMs?: number;
    maxDurationMs?: number;
    viewportMultiplier?: number;
}
```

## TimelineOptions

Из `@nova-lab/timeline`.

`InternalTimelineOptions` → [`TimelineOptions`](./helpers#timelineoptions)

```ts
export type TimelineOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<InternalTimelineOptions<G, T>, 'groups' | 'tooltip' | 'taskContextMenu'> & {
    groups: TimelineGroupsOptions<G, T>;
    tooltip: TimelineTooltipOptions<G, T>;
    taskContextMenu?: TimelineTaskContextMenuOptions<G, T>;
};
```

## TimelineOutlineStyle

Из `@nova-lab/timeline`.

```ts
export interface TimelineOutlineStyle {
    color?: string;
    width?: number;
    radius?: number;
    dash?: number[];
}
```

## TimelineOverlayCollisionOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineOverlayCollisionOptions {
    mode?: 'flip' | 'shift' | 'clamp' | 'none';
    padding?: number;
}
```

## TimelineOverlayInput

Из `@nova-lab/timeline`.

```ts
export type TimelineOverlayInput = string | ({
    type?: string;
    id?: string;
    value?: unknown;
} & Record<string, unknown>);
```

## TimelineOverlayPlacement

Из `@nova-lab/timeline`.

```ts
export type TimelineOverlayPlacement = 'top' | 'top-start' | 'top-end' | 'right' | 'right-start' | 'right-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'left-start' | 'left-end' | 'center';
```

## TimelineOverlayProps

Из `@nova-lab/timeline`.

```ts
export interface TimelineOverlayProps {
    open?: boolean;
    kind?: 'menu' | 'panel' | 'popover';
    placement?: TimelineOverlayPlacement;
    offset?: number;
    anchor?: TimelineOverlayAnchor;
    collision?: TimelineOverlayCollisionOptions;
    dismiss?: boolean | {
        outside?: boolean;
        escape?: boolean;
    };
    modal?: boolean;
    backdrop?: boolean;
    className?: string | Array<string>;
    onOpenChange?: (open: boolean, event?: Event) => void;
}
```

## TimelinePlugin

Из `@nova-lab/timeline`.

```ts
export interface TimelinePlugin<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    id: string;
    setup(context: TimelinePluginContext<G, T>): void | (() => void);
}
```

## TimelinePluginContext

Из `@nova-lab/timeline`.

```ts
export interface TimelinePluginContext<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    root: TimelineRootApi<G, T>;
    layers: {
        add(layer: TimelineVisualLayer): () => void;
    };
    commands: {
        add<Payload = unknown>(id: string, handler: (payload: Payload) => void): () => void;
        run<Payload = unknown>(id: string, payload: Payload): void;
    };
    pointFromEvent(event: MouseEvent): TimelinePluginPoint;
    invalidate(scope: TimelineInvalidationKind | Array<TimelineInvalidationKind>): void;
}
```

## TimelinePluginLayerPlacement

Из `@nova-lab/timeline`.

```ts
export interface TimelinePluginLayerPlacement {
    anchor?: string;
    order?: number;
    clip?: 'none' | 'chart' | 'tasks' | 'timescale' | 'ungrouped' | 'root';
}
```

## TimelineRefreshOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineRefreshOptions {
    tasks?: boolean;
    groups?: boolean;
}
```

## TimelineResizeCommitMode

Из `@nova-lab/timeline`.

```ts
export type TimelineResizeCommitMode = 'lazy' | 'live';
```

## TimelineResizeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineResizeOptions {
    groupColumns: TimelineResizeCommitMode;
    ungroupedPanel: TimelineResizeCommitMode;
}
```

## TimelineScrollbarAppearanceOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineScrollbarAppearanceOptions {
    trackVisible?: boolean;
    idleTrackOpacity?: number;
    activeTrackOpacity?: number;
    idleThumbOpacity?: number;
    activeThumbOpacity?: number;
    idleDelayMs?: number;
    /** Multiplier for active opacities in idle state (0–1). Takes precedence over legacy idle opacities. */
    idleOpacity?: number;
    /** Active-to-idle fade in milliseconds for a multiplier strictly between 0 and 1 (default 200). */
    idleTransitionMs?: number;
    grips?: Partial<Record<'horizontal' | 'mainVertical', Partial<Record<'start' | 'end', TimelineScrollbarGripAppearance>>>>;
    thumbFill?: TimelineScrollbarFill;
    trackColor?: string;
    radius?: number;
    /** Thickness of the scrollbar and its hit area, in pixels (8–32). */
    thickness?: number;
}
```

## TimelineScrollbarFill

Из `@nova-lab/timeline`.

```ts
export type TimelineScrollbarFill = string | {
    type: 'linear-gradient';
    from: string;
    to: string;
    /** Angle in degrees. Zero runs from left to right. */
    angle: number;
};
```

## TimelineScrollbarGripAppearance

Из `@nova-lab/timeline`.

```ts
export interface TimelineScrollbarGripAppearance {
    shape?: 'circle' | 'square' | 'triangle';
    /** Size in pixels, limited by the available thumb geometry. */
    size?: number;
    color?: string;
}
```

## TimelineScrollbarResizeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineScrollbarResizeOptions {
    horizontal?: {
        start?: boolean;
        end?: boolean;
    };
    mainVertical?: {
        start?: boolean;
        end?: boolean;
    };
}
```

## TimelineScrollOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineScrollOptions {
    horizontalBarEnabled: boolean;
    mainVerticalBarEnabled: boolean;
    ungroupedVerticalBarEnabled: boolean;
    resize?: TimelineScrollbarResizeOptions;
    appearance?: TimelineScrollbarAppearanceOptions;
    render?: TimelineScrollbarRenderer | null;
}
```

## TimelineSnap

Из `@nova-lab/timeline`.

```ts
export type TimelineSnap = {
    scale: 'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'month' | 'year';
    step: number;
} | null;
```

## TimelineTextModeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTextModeOptions {
    timeScale: TimelineTextRenderMode;
    taskLabels: TimelineTextRenderMode;
    uiLabels: TimelineTextRenderMode;
}
```

## TimelineTimeRangeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeRangeOptions {
    min: number;
    max: number;
    start: number;
    end: number;
}
```

## TimelineTimeScaleBandRange

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeScaleBandRange {
    /** Inclusive start, in epoch milliseconds. */
    start: number;
    /** Exclusive end, in epoch milliseconds. */
    end: number;
    color: string;
    label?: string;
}
```

## TimelineTimeScaleLabelToken

Из `@nova-lab/timeline`.

```ts
export type TimelineTimeScaleLabelToken = keyof typeof tokens;
```

## TimelineTimeScaleLineOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeScaleLineOptions {
    /** Whether the built-in scale draws this line. The minimal preset hides the minor line by default. */
    visible?: boolean;
    step: {
        count: number;
        unit: TimelineTimeScaleStepUnit;
    };
    format: Intl.DateTimeFormatOptions;
    /** Optional template for the rendered tick label. An empty template hides the label. */
    labelTemplate?: string;
}
```

## TimelineTimeScaleOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeScaleOptions {
    enabled: boolean;
    format: Array<TimeScaleFormat>;
    /** Explicit levels ordered by the visible duration. Null restores density-based selection. */
    zoomLevels?: TimelineTimeScaleZoomLevel[] | null;
    height: number;
    minTickWidthPx: number;
    maxTicksInView: number;
    preset?: TimelineTimeScalePreset;
    presentation?: TimelineTimeScalePresentation;
    render?: (context: TimelineTimeScaleRenderContext) => ReadonlyArray<TimelineVisualPrimitive> | null;
}
```

## TimelineTimeScalePreset

Из `@nova-lab/timeline`.

```ts
export type TimelineTimeScalePreset = 'calendar' | 'ticks' | 'bands' | 'minimal';
```

## TimelineTimeScaleStepUnit

Из `@nova-lab/timeline`.

```ts
export type TimelineTimeScaleStepUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year';
```

## TimelineTimeScaleZoomLevel

Из `@nova-lab/timeline`.

```ts
export interface TimelineTimeScaleZoomLevel {
    /** Inclusive upper bound in milliseconds. Omit it on the last level. */
    maxVisibleDurationMs?: number;
    major: TimelineTimeScaleLineOptions;
    minor: TimelineTimeScaleLineOptions;
    preset?: TimelineTimeScalePreset;
    presentation?: TimelineTimeScalePresentation;
}
```

## TimelineTooltipController

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipController {
    pin: (taskId: string, options?: {
        spec?: TimelineTooltipSpec;
    }) => boolean;
    unpin: () => void;
}
```

## TimelineTooltipDescription

Из `@nova-lab/timeline`.

`InternalTimelineTooltipDescription` → [`TimelineTooltipDescription`](./helpers#timelinetooltipdescription)

```ts
export type TimelineTooltipDescription = InternalTimelineTooltipDescription;
```

## TimelineTooltipHoverContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipHoverContext<G extends TimelineGroupInput, T extends TimelineTaskInput> {
    pointer: TimelineHoverPointer;
    revision?: number;
    task: T | null;
    group: G | null;
    getCell?: () => {
        value: unknown;
        x: number;
        y: number;
        width: number;
        height: number;
    };
    getTaskProfile?: () => {
        id: string;
        recipeId?: string;
        variantId?: string;
    };
    getTaskBlockId?: () => string | null;
    getSelection: () => {
        taskIds: readonly string[];
        task: T | null;
    };
}
```

## TimelineTooltipOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipOptions<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    enabled?: boolean;
    delay?: number;
    hideDelay?: number;
    trigger?: TimelineTooltipTrigger;
    placement?: 'cursor' | 'top' | 'right' | 'bottom' | 'left';
    position?: TimelineTooltipPosition<G, T>;
    followCursor?: boolean;
    className?: string | Array<string>;
    contentClassName?: string | Array<string>;
    /** undefined delegates to the existing task tooltip; null suppresses the tooltip. */
    resolveHover?: (context: TimelineTooltipHoverContext<G, T>) => TimelineTooltipSpec | null | undefined;
    /** null hides this task's tooltip; undefined uses the existing chart configuration. */
    resolve?: (context: {
        task: T;
        group: G | null;
        /** Resolves the profile and variant used at the task's current rendered width. */
        getTaskProfile?: () => {
            id: string;
            variantId?: string;
        };
    }) => TimelineTooltipSpec | null | undefined;
    describe?: (context: {
        task: T;
        group: G | null;
    }) => TimelineTooltipDescription | null;
    background?: string;
}
```

## TimelineTooltipPosition

Из `@nova-lab/timeline`.

```ts
export type TimelineTooltipPosition<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = 'cursor' | 'task' | ((context: TimelineTooltipPositionContext<G, T>) => TimelineTooltipAnchor | null | undefined);
```

## TimelineTooltipPositionContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipPositionContext<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    type: 'task';
    task: TimelineTask<G, T>;
    group: G | null;
    pointerX: number;
    pointerY: number;
    taskX: number;
    taskY: number;
    taskWidth: number;
    taskHeight: number;
    x: number;
    y: number;
    width: number;
    height: number;
    mouseX: number;
    mouseY: number;
}
```

## TimelineTooltipSpec

Из `@nova-lab/timeline`.

```ts
export interface TimelineTooltipSpec {
    delay?: number;
    hideDelay?: number;
    render: (context: TimelineTooltipRenderContext) => ReadonlyArray<TimelineVisualPrimitive>;
}
```

## TimelineTooltipTrigger

Из `@nova-lab/timeline`.

```ts
export type TimelineTooltipTrigger = 'hover' | 'focus' | 'click' | 'manual' | {
    pointer?: 'hover' | 'click' | false;
    keyboard?: 'focus' | false;
    modifier?: 'ctrl' | 'meta' | 'shift' | 'alt';
    button?: 'left' | 'middle' | 'right';
};
```

## TimelineTrustedBodyOnlyVisibleFastPathOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineTrustedBodyOnlyVisibleFastPathOptions {
    enabled: boolean;
    maxTaskWidthPx?: number;
    color?: string | [number, number, number, number];
}
```

## TimelineUngroupedEmptyAreaContext

Из `@nova-lab/timeline`.

```ts
export interface TimelineUngroupedEmptyAreaContext {
    /** Full free rectangle in Timeline canvas coordinates. */
    area: TimelineVisualRect;
    title: string;
    scrollY: number;
}
```

## TimelineUngroupedPanelOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineUngroupedPanelOptions {
    /** Reserved title area in pixels. Defaults to 28. */
    headerHeight?: number;
    /** Extend vertical grid lines below the header. Defaults to false. */
    showGrid?: boolean;
    enabled: boolean;
    height: number;
    title: string;
    emptyArea?: TimelineUngroupedEmptyAreaRenderer | null;
    /** Optional background under unassigned tasks, clipped to their viewport. */
    background?: ((context: TimelineUngroupedEmptyAreaContext & {
        hasSelectedTask: boolean;
        taskHeight: number;
    }) => ReadonlyArray<TimelineVisualPrimitive>) | null;
}
```

## TimelineVisibleDataDiagnostics

Из `@nova-lab/timeline`.

```ts
export interface TimelineVisibleDataDiagnostics {
    prepareMs: number;
    groupsMs: number;
    taskSearchMs: number;
    taskLayoutMs: number;
    taskSortMs: number;
    blocksBuildMs: number;
    clusterMs: number;
    groupsScanned: number;
    searchedRows: number;
    taskCandidates: number;
    duplicateTasks: number;
    culledTasks: number;
    visibleGroups: number;
    visibleTasks: number;
    visibleBlocks: number;
}
```

## TimeScaleFormat

Из `@nova-lab/timeline`.

```ts
export type TimeScaleFormat = {
    interval: number;
    format: Intl.DateTimeFormatOptions;
    majorFormat: Intl.DateTimeFormatOptions;
};
```

## addZonedTime

Из `@nova-lab/timeline/time`.

```ts
export declare function addZonedTime(timestamp: number, unit: TimelineTimeUnit, step: number, timezone: string): number;
```

## floorZonedTime

Из `@nova-lab/timeline/time`.

```ts
export declare function floorZonedTime(timestamp: number, unit: TimelineTimeUnit, timezone: string): number;
```

## resolveTimelineMarkerLabelMetrics

Из `@nova-lab/timeline/marker-label`.

```ts
export declare function resolveTimelineMarkerLabelMetrics(style: TimelineMarkerLabelAppearance, text?: string): {
    size: number;
    width: number;
    height: number;
    offsetX: number;
    offsetY: number;
};
```
