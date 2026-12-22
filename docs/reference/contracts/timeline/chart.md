---
description: "@nova-lab/timeline 2.3.0-dev.66. Монтаж, методы графика и синхронизация."
---

# Timeline · Монтаж, методы графика и синхронизация

`@nova-lab/timeline@2.3.0-dev.66` · [Указатель API](./index)

Импортируйте типы через `import type`. Внутренние имена раскрыты в [пояснениях](./helpers).

Для `TimelineChart.mount`, `mountInScene` и `linkViewports` см. [сигнатуры функций](./helpers#mount). Методами экземпляра владеют `TimelineChartHandle` и `TimelineRootApi` на этой странице.

## TimelineChart

Из `@nova-lab/timeline`.

```ts
export declare const TimelineChart: {
    readonly mount: typeof mount;
    readonly mountInScene: typeof mountInScene;
    readonly linkViewports: typeof linkTimelineViewports;
    readonly get: (id: string) => TimelineChartHandle | undefined;
    readonly has: (id: string) => boolean;
    readonly list: () => ReadonlyArray<TimelineChartHandle>;
    readonly unmount: (id: string) => boolean;
    readonly plugins: TimelineChartPluginFactories;
};
```

## TimelineChartEntityID

Из `@nova-lab/timeline`.

```ts
export type TimelineChartEntityID = string;
```

## TimelineChartHandle

Из `@nova-lab/timeline`.

```ts
export type TimelineChartHandle<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = TimelineRootApi<G, T> & {
    readonly id: string;
    readonly target: HTMLElement;
    readonly canvas: HTMLCanvasElement;
    readonly tooltip: TimelineTooltipController;
    on<K extends keyof TimelineEventPayloads<G, T>>(event: K, listener: TimelineChartEventListener<G, T, K>): () => void;
    once<K extends keyof TimelineEventPayloads<G, T>>(event: K, listener: TimelineChartEventListener<G, T, K>): () => void;
    off<K extends keyof TimelineEventPayloads<G, T>>(event: K, listener: TimelineChartEventListener<G, T, K>): void;
    getRenderingState(): TimelineRenderingState;
    hitTestCluster(point: TimelineHitTestPoint): TimelineClusterHit<T> | null;
    getPorts(direction?: 'incoming' | 'outgoing'): ReadonlyArray<TimelineResolvedPort>;
    setTheme(id: string): void;
    resize(options?: TimelineChartResizeOptions): void;
    destroy(): void;
    onDispose(listener: () => void): () => void;
};
```

## TimelineChartMountConfig

Из `@nova-lab/timeline`.

```ts
export interface TimelineChartMountConfig<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    id: string;
    data?: TimelineRootData<G, T>;
    options?: PartialDeep<TimelineOptions<G, T>>;
    taskProfileBy?: TimelineTaskProfileBy<T>;
    resolveTaskProfile?: TimelineTaskProfileResolver<T>;
    defaultTaskProfile?: string;
    taskProfiles?: TimelineTaskProfilesOptions<G, T>;
    visualProfiles?: TimelineVisualProfilesOptions<G, T>;
    visuals?: TimelineVisuals<G, T>;
    assets?: Array<NovaAssetBundle>;
    plugins?: Array<TimelinePlugin<G, T>>;
    width?: number | string;
    height?: number | string;
    maxDpr?: number;
    theme?: string;
    themes?: Array<NovaThemeDefinition>;
    rootClassName?: string;
    styleSheet?: string;
    renderer?: RendererType | 'webgl' | 'web2d' | '2d';
    loop?: boolean;
    sync?: TimelineRootSyncMode;
}
```

## TimelineChartPluginFactories

Из `@nova-lab/timeline`.

```ts
export interface TimelineChartPluginFactories {
    annotations<G extends TimelineGroupInput, T extends TimelineTaskInput>(): TimelinePlugin<G, T>;
    minimap<G extends TimelineGroupInput, T extends TimelineTaskInput>(options?: TimelineMinimapPluginOptions): TimelinePlugin<G, T>;
    markers<G extends TimelineGroupInput, T extends TimelineTaskInput>(options?: TimelineMarkersPluginOptions<G, T>): TimelinePlugin<G, T> & {
        updateOptions(options: TimelineMarkersPluginOptions<G, T>): void;
    };
    createMarkersController<G extends TimelineGroupInput, T extends TimelineTaskInput>(initialMarkers?: Array<TimelineMarkerInput<G, T>>): TimelineMarkersController<G, T>;
    linkCreate<G extends TimelineGroupInput, T extends TimelineTaskInput>(options?: TimelineLinkCreatePluginOptions): TimelinePlugin<G, T> & {
        updateOptions(options: TimelineLinkCreatePluginOptions): void;
    };
    createLinkCreateController(options?: TimelineLinkCreateControllerOptions): TimelineLinkCreateController;
    marqueeSelection<G extends TimelineGroupInput, T extends TimelineTaskInput>(options?: TimelineMarqueeSelectionPluginOptions): TimelinePlugin<G, T> & {
        updateOptions(options: TimelineMarqueeSelectionPluginOptions): void;
    };
    createMarqueeSelectionController(options?: TimelineMarqueeSelectionControllerOptions): TimelineMarqueeSelectionController;
}
```

## TimelineChartResizeOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineChartResizeOptions {
    width?: number;
    height?: number;
}
```

## TimelineRenderingOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineRenderingOptions {
    adaptiveDpr?: false | TimelineAdaptiveDprOptions;
    taskTextVisible: boolean;
    taskText?: {
        visible: boolean;
        mode?: 'always' | 'lod';
        minTaskWidthPx?: number;
        minTaskHeightPx?: number;
        maxVisibleLabels?: number;
        hysteresisPx?: number;
        zoomBuckets?: Array<number>;
        prewarmAdjacentBuckets?: boolean;
        rasterBudgetMs?: number;
        interaction?: 'stable' | 'defer';
    };
    textModes?: TimelineTextModeOptions;
    textDeferred?: TimelineTextDeferredRenderingOptions;
    trustedBodyOnlyVisibleFastPath?: TimelineTrustedBodyOnlyVisibleFastPathOptions;
    taskDensityLod?: TimelineTaskDensityLodOptions;
    viewportReuse?: TimelineViewportReuseOptions;
    gpuTaskInstances?: TimelineGpuTaskInstancesOptions;
}
```

## TimelineRenderingState

Из `@nova-lab/timeline`.

```ts
export interface TimelineRenderingState {
    dpr: number;
    adaptiveDpr: {
        enabled: boolean;
        reason: TimelineDprReason;
    };
}
```

## TimelineRootApi

Из `@nova-lab/timeline`.

```ts
export interface TimelineRootApi<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    options(options?: PartialDeep<TimelineOptions<G, T>>): TimelineOptions<G, T>;
    getViewport(): TimelineViewportState;
    setViewport(patch: TimelineViewportPatch, meta?: TimelineViewportMutationMeta): void;
    /**
     * Задаёт видимый временной диапазон тем же путём, что и пользовательский сдвиг или масштаб:
     * перестраивается только то, что зависит от диапазона. Границы и допустимая длительность
     * применяются так же, как при `options({ timeRange: { start, end } })`.
     * Событие `RangeChanged` не публикуется: оно сообщает только о действиях пользователя.
     * Как и пользовательское действие, вызов включает отложенный текст при `rendering.textDeferred.enabled`
     * и не меняет сохранённые options — options монтирования или последний patch `options()`: при их
     * повторном применении возвращаются все записанные в них значения, в том числе диапазон и прокрутка.
     */
    setRange(start: number, end: number): void;
    getData(): TimelineRootData<G, T>;
    /** Видимые строки, включая частично обрезанные, в порядке отображения. */
    getVisibleGroups(): TimelineGroupBounds[];
    /** Для скрытой или отсутствующей строки возвращается null. */
    getGroupBounds(groupId: string): TimelineGroupBounds | null;
    /** Пересечения по загруженным интервалам группы, независимо от прокрутки. */
    getOverlappingTaskIds(taskId: string): string[];
    /** Возвращает стабильные id выбранных задач из текущего владельца selection. */
    getSelectedTaskIds(): Array<string>;
    data(data: TimelineRootData<G, T>, meta?: TimelineHistoryMutationMeta): void;
    add(items: TimelineRootData<G, T>, meta?: TimelineHistoryMutationMeta): void;
    update(items: TimelineRootUpdateData<G, T>, meta?: TimelineHistoryMutationMeta): void;
    remove(items: TimelineRootRemoveData, meta?: TimelineHistoryMutationMeta): void;
    readonly history: {
        undo(event?: Event): boolean;
        redo(event?: Event): boolean;
        clear(event?: Event): void;
        pause(): void;
        resume(): void;
        state(): TimelineHistoryState;
    };
    focusOnTask(taskId: string, options?: TimelineRootFocusOptions): boolean;
    /** Фокусирует видимую группу, включая пустую; false для отсутствующей/скрытой. */
    focusOnGroup(groupId: string, align?: 'start' | 'center' | 'end'): boolean;
    expandTaskGroup(taskGroupId: string): boolean;
    collapseTaskGroup(taskGroupId: string): boolean;
    collapseAllTaskGroups(): void;
    toggleCollapse(groupId: string): boolean;
    toggleCollapseAll(): void;
    readonly expandedTaskGroupId: string | null;
    /** Отложенные patches объединяются по id; не добавляют записи истории. */
    scheduleUpdate(items: Pick<TimelineRootUpdateData<G, T>, 'groups' | 'tasks' | 'backgrounds'>): void;
    scheduleRemove(items: Pick<TimelineRootRemoveData, 'groups' | 'tasks' | 'backgrounds'>): void;
    addCustomTime(render: () => CustomTime): void;
    addCustomTime(group: string, render: () => CustomTime): void;
    clearCustom(group?: string): void;
    clearAllCustom(): void;
    expandGroup(groupId: string): boolean;
    collapseGroup(groupId: string): boolean;
    toggleGroup(groupId: string): boolean;
    setGroupExpanded(groupId: string, expanded: boolean): boolean;
    expandGroupBranch(groupId: string): boolean;
    collapseGroupBranch(groupId: string): boolean;
    selectTasks(taskIds: Array<string>, options?: {
        clearPrevious?: boolean;
    }): void;
    selectPoints(pointIds: Array<string>, options?: {
        clearPrevious?: boolean;
    }): void;
    unselectPoints(pointIds: Array<string>): void;
    selectLinks(linkIds: Array<string>, options?: {
        clearPrevious?: boolean;
    }): void;
    unselectLinks(linkIds: Array<string>): void;
    selectAnnotations(ids: {
        points?: Array<string>;
        links?: Array<string>;
    }, options?: {
        clearPrevious?: boolean;
    }): void;
    clearSelection(): void;
    getSelectedPoints(): Array<TimelinePointInput>;
    getSelectedLinks(): Array<TimelineLinkInput>;
    refresh(options?: TimelineRefreshOptions): void;
    hitTestBatch(points: ReadonlyArray<TimelineHitTestPoint>): Array<TimelineTask<G, T> | null>;
    batch(callback: (api: TimelineRootApi<G, T>) => void): void;
    getTaskOverlayAnchor(taskId: string): TimelineOverlayAnchor | null;
    openOverlay(input: TimelineOverlayInput, payload?: Record<string, unknown>): string | null;
    closeOverlay(id?: string, event?: Event): void;
    closeOverlays(event?: Event): void;
    updateOverlay(id: string, patch: TimelineOverlayProps & Record<string, unknown>): void;
    getOpenOverlayIds(): Array<string>;
}
```

## TimelineSceneBounds

Из `@nova-lab/timeline`.

```ts
export interface TimelineSceneBounds {
    x: number;
    y: number;
    width: number;
    height: number;
}
```

## TimelineSceneHandle

Из `@nova-lab/timeline`.

```ts
export interface TimelineSceneHandle<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> {
    readonly id: string;
    readonly api: TimelineRootApi<G, T>;
    on: TimelineChartHandle<G, T>['on'];
    resize(bounds: TimelineSceneBounds): void;
    destroy(): void;
    onDispose(listener: () => void): () => void;
}
```

## TimelineSceneMountConfig

Из `@nova-lab/timeline`.

```ts
export type TimelineSceneMountConfig<G extends TimelineGroupInput = TimelineGroupInput, T extends TimelineTaskInput = TimelineTaskInput> = Omit<TimelineChartMountConfig<G, T>, 'width' | 'height' | 'maxDpr' | 'theme' | 'themes' | 'renderer' | 'loop'> & {
    bounds: TimelineSceneBounds;
    keyboardTarget?: HTMLElement;
};
```

## TimelineViewportConnection

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportConnection {
    pause(): void;
    resume(): void;
    dispose(): void;
}
```

## TimelineViewportLinkOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportLinkOptions {
    direction?: 'any' | {
        leader: Chart;
    };
    time?: {
        position: 'same-center' | 'keep-offset' | 'independent';
        zoom: 'same-duration' | 'relative' | 'independent';
    };
    vertical?: 'independent' | 'same-pixels';
}
```

## TimelineViewportMutationMeta

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportMutationMeta {
    source?: string;
}
```

## TimelineViewportOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportOptions {
    mainScrollY: number;
    ungroupedScrollY: number;
    minDurationMs: number;
    maxDurationMs: number;
    zoom?: {
        /** Logarithmic scale change per normalized wheel pixel. */
        wheelSensitivity?: number;
        /** Maximum logarithmic scale change from one wheel event. */
        maxStep?: number;
    };
}
```

## TimelineViewportPatch

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportPatch {
    timeRange?: {
        start: number;
        end: number;
    };
    mainScrollY?: number;
    ungroupedScrollY?: number;
}
```

## TimelineViewportReuseOptions

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportReuseOptions {
    enabled: boolean;
    minPlannedTasks?: number;
    overscanTime?: number;
    overscanRows?: number;
    maxOverscanFactor?: number;
    refineIdleMs?: number;
    zoom?: boolean;
    zoomMaxScale?: number;
}
```

## TimelineViewportState

Из `@nova-lab/timeline`.

```ts
export interface TimelineViewportState {
    timeRange: {
        start: number;
        end: number;
    };
    mainScrollY: number;
    ungroupedScrollY: number;
}
```

## timelineSync

Из `@nova-lab/timeline/sync`.

```ts
export declare function timelineSync(chart: TimelineChartHandle<any, any>, options?: TimelineSyncOptions): TimelineSyncEndpoint;
```

## TimelineSyncEndpoint

Из `@nova-lab/timeline/sync`.

```ts
export interface TimelineSyncEndpoint extends NovaSyncParticipant {
    dispose: () => void;
}
```

## TimelineSyncOptions

Из `@nova-lab/timeline/sync`.

```ts
export interface TimelineSyncOptions {
    selection?: 'tasks' | 'all';
    scaleId?: string;
}
```

## TimelineSyncRef

Из `@nova-lab/timeline/sync`.

```ts
export interface TimelineSyncRef {
    type: 'task' | 'point' | 'link';
    key: string;
}
```
