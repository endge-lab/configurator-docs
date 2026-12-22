---
description: "TypeScript-декларации @endge/ui-vue 3.8.0-dev.109, группа ui; исходных модулей: 39."
---

# @endge/ui-vue: ui

Версия source: 3.8.0-dev.109. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/ui-vue); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [96846e0ceefadc7e87d4b40084f8510ba8a7d8b7](https://github.com/endge-lab/ui-vue/tree/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7).

## src/ui/filter/index.ts

Исходный модуль: [src/ui/filter/index.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/filter/index.ts)

```ts
export { default as EndgeFilterField } from './EndgeFilterField.vue';
export { default as EndgeFilterRenderer } from './EndgeFilterRenderer.vue';
```

## src/ui/overlay/context-menu-manager.ts

Исходный модуль: [src/ui/overlay/context-menu-manager.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/overlay/context-menu-manager.ts)

```ts
import type { ContextMenuDescriptor, ContextMenuItemDescriptor, ContextMenuNodeDescriptor, RuntimeActionContext } from '@endge/core';
export interface EndgeContextMenuOpenInput<TContext extends RuntimeActionContext = RuntimeActionContext> {
    ownerId: string;
    x: number;
    y: number;
    menu: ContextMenuDescriptor;
    context: TContext;
}
export interface EndgeContextMenuState {
    open: boolean;
    ownerId: string | null;
    x: number;
    y: number;
    menu: ContextMenuDescriptor | null;
    context: RuntimeActionContext | null;
}
export declare const endgeContextMenuState: {
    open: boolean;
    ownerId: string | null;
    x: number;
    y: number;
    menu: {
        kind: "context-menu";
        items: ({
            kind: "item";
            id: string;
            label: string;
            action: import("@endge/core").RuntimeActionId;
            input?: unknown;
            icon?: string | undefined;
            disabled?: boolean | undefined;
        } | {
            kind: "separator";
            id: string;
        })[];
    } | null;
    context: {
        surface: import("@endge/core").RuntimeActionSurface;
        runtimeId?: string | undefined;
        target?: unknown;
    } | null;
};
export declare function openEndgeContextMenu(input: EndgeContextMenuOpenInput): void;
export declare function closeEndgeContextMenu(ownerId?: string): void;
export declare function getContextMenuItems(): ContextMenuNodeDescriptor[];
export declare const getExecutableContextMenuItems: typeof getContextMenuItems;
export declare function executeEndgeContextMenuItem(item: ContextMenuItemDescriptor): Promise<void>;
export declare function resolveEndgeContextMenuItemLabel(item: ContextMenuItemDescriptor): string;
```

## src/ui/overlay/tooltip/endge-tooltip-manager.ts

Исходный модуль: [src/ui/overlay/tooltip/endge-tooltip-manager.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/overlay/tooltip/endge-tooltip-manager.ts)

```ts
import type { EndgeTooltipConfiguration } from '@endge/core';
import type { InjectionKey, VNodeChild } from 'vue';
export type EndgeTooltipContentKind = 'text' | 'markdown' | 'rich';
export type EndgeTooltipActivationReason = 'pointer' | 'focus';
export interface EndgeVueTooltipPolicy extends EndgeTooltipConfiguration {
}
export interface EndgeVueTooltipRequest {
    ownerId: string;
    domId: string;
    anchor: HTMLElement;
    kind: EndgeTooltipContentKind;
    policy?: Partial<EndgeVueTooltipPolicy>;
    className?: unknown;
    authoredId?: string;
    part?: string;
    renderContent: () => VNodeChild;
}
export interface EndgeVueTooltipState {
    phase: 'idle' | 'pending' | 'visible';
    ownerId: string | null;
    domId: string | null;
    anchor: HTMLElement | null;
    kind: EndgeTooltipContentKind;
    policy: EndgeVueTooltipPolicy;
    className: unknown;
    authoredId: string | null;
    part: string | null;
    content: VNodeChild | null;
}
export declare class EndgeVueTooltipManager {
    readonly state: EndgeVueTooltipState;
    readonly adapterId: string;
    constructor(adapterId: string, defaults: EndgeTooltipConfiguration);
    activate(request: EndgeVueTooltipRequest, reason: EndgeTooltipActivationReason): void;
    deactivate(ownerId: string, reason: EndgeTooltipActivationReason, anchor?: HTMLElement): void;
    detachTrigger(ownerId: string, anchor: HTMLElement): void;
    reattachIfHovered(ownerId: string, anchor: HTMLElement, createRequest: (anchor: HTMLElement) => EndgeVueTooltipRequest): void;
    refreshTrigger(ownerId: string, anchor: HTMLElement, createRequest: (anchor: HTMLElement) => EndgeVueTooltipRequest): void;
    close(ownerId?: string): void;
    dispose(): void;
}
export declare const EndgeVueTooltipManagerKey: InjectionKey<EndgeVueTooltipManager>;
export declare function attachEndgeTooltipTriggerAttrs(attrs: Record<string, unknown>, manager: EndgeVueTooltipManager | null, ownerId: string, createRequest: (anchor: HTMLElement) => EndgeVueTooltipRequest): void;
```

## src/ui/render/sfc/SFCRender_Badge.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Badge.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Badge.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Badge: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Base.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Base.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Base.ts)

```ts
import type { EndgeStyleMatchNode, RComponentSFC_IR_ElementNode } from '@endge/core';
import type { SFCVueRenderConditionState, SFCVueRenderContext, SFCVueRenderFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare function SFCRender_Base(renderFn: SFCVueRenderFunction): SFCVueRenderFunction;
export declare function resolveSFCConditionState(node: RComponentSFC_IR_ElementNode, context: SFCVueRenderContext, previousMatched: boolean): SFCVueRenderConditionState;
export declare function createSFCBaseAttrs(node: RComponentSFC_IR_ElementNode, props: Record<string, unknown>, styleNode?: EndgeStyleMatchNode, runtimeScopeIds?: readonly string[]): Record<string, unknown>;
export declare function attachSFCShorthandTooltip(attrs: Record<string, unknown>, node: RComponentSFC_IR_ElementNode, props: Record<string, unknown>, context: SFCVueRenderContext): void;
export declare function createSFCNodeEventAttrs(node: RComponentSFC_IR_ElementNode, props: Record<string, unknown>, context: SFCVueRenderContext): Record<string, unknown>;
```

## src/ui/render/sfc/SFCRender_BoundaryRegistry.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_BoundaryRegistry.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_BoundaryRegistry.ts)

```ts
import type { RuntimeBoundaryPatch } from '@endge/core';
import type { InjectionKey } from 'vue';
export interface SFCVueBoundaryController {
    applyPatch: (patch: RuntimeBoundaryPatch) => boolean | Promise<boolean>;
}
export interface SFCVueBoundaryRegistry {
    register: (boundaryId: string, controller: SFCVueBoundaryController) => VoidFunction;
    applyPatch: (patch: RuntimeBoundaryPatch) => Promise<boolean>;
}
export declare const SFCVueBoundaryRegistryKey: InjectionKey<SFCVueBoundaryRegistry>;
export declare function createSFCVueBoundaryRegistry(): SFCVueBoundaryRegistry;
```

## src/ui/render/sfc/SFCRender_Box.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Box.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Box.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Box: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Checkbox.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Checkbox.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Checkbox.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Checkbox: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Component.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Component.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Component.ts)

```ts
import type { SFCVueRenderFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Component: SFCVueRenderFunction;
```

## src/ui/render/sfc/SFCRender_Context.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Context.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Context.ts)

```ts
import type { ComponentSFCEventBoundary, ComponentSFCRenderPort, ComponentSFCRequiredPortBinding, EndgeStyleMatchNode, EndgeStyleSheetArtifact, ProgramMetadata, RComponentSFC_IR, SFCRenderInspectionSessionLike } from '@endge/core';
import type { SFCVueRenderContext, SFCVueRenderIteration } from '@/services/render/sfc/sfc-vue-render.type';
import type { EndgeVueTooltipManager } from '@/ui/overlay/tooltip/endge-tooltip-manager';
export declare function createSFCVueRenderContext(props: Record<string, unknown> | undefined, renderVersion?: number, host?: ComponentSFCRenderPort | null, ir?: RComponentSFC_IR | null, componentStack?: readonly string[], consumerScope?: string, inheritedStyleArtifacts?: readonly EndgeStyleSheetArtifact[], inheritedEventBoundary?: ComponentSFCEventBoundary | null, inspection?: SFCRenderInspectionSessionLike | null, metadata?: ProgramMetadata | null, variant?: string, tooltipManager?: EndgeVueTooltipManager | null, portBindings?: readonly ComponentSFCRequiredPortBinding[], inheritedContext?: Partial<Pick<SFCVueRenderContext, 'context' | 'translate' | 'runtimeScopeIds'>>): SFCVueRenderContext;
export declare function extendSFCVueRenderContext(context: SFCVueRenderContext, locals: Record<string, unknown>, iteration?: SFCVueRenderIteration | null, consumerScope?: string, dataScope?: {
    kind: "table-row";
    boundaryId: string;
    rowKey: unknown;
} | null): SFCVueRenderContext;
export declare function extendSFCVueStyleContext(context: SFCVueRenderContext, parent: EndgeStyleMatchNode): SFCVueRenderContext;
```

## src/ui/render/sfc/SFCRender_DateTime.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_DateTime.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_DateTime.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_DateTime: SFCVueRenderAdapterFunction;
export declare function formatSFCDateTime(value: unknown, format: unknown, timezone: unknown, empty: unknown): string;
```

## src/ui/render/sfc/SFCRender_Divider.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Divider.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Divider.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Divider: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Dot.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Dot.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Dot.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Dot: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Evaluator.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Evaluator.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Evaluator.ts)

```ts
import type { RComponentSFC_IR_Value } from '@endge/core';
import type { SFCVueRenderBinding, SFCVueRenderContext } from '@/services/render/sfc/sfc-vue-render.type';
export declare function evaluateSFCValue(value: RComponentSFC_IR_Value | undefined, context: SFCVueRenderContext): unknown;
export declare function evaluateSFCBinding(binding: SFCVueRenderBinding, context: SFCVueRenderContext): unknown;
export declare function evaluateSFCProps(props: Record<string, RComponentSFC_IR_Value> | undefined, context: SFCVueRenderContext): Record<string, unknown>;
export declare function isTruthySFCValue(value: unknown): boolean;
export declare function readSFCPath(path: string, context: SFCVueRenderContext): unknown;
export declare function readSFCObjectPath(path: string, source: unknown): unknown;
```

## src/ui/render/sfc/SFCRender_Flex.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Flex.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Flex.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Flex: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Grid.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Grid.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Grid.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Grid: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Icon.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Icon.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Icon.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Icon: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Input.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Input.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Input.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Input: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Node.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Node.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Node.ts)

```ts
import type { RComponentSFC_IR_Node } from '@endge/core';
import type { SFCVueRenderContext, SFCVueRenderH, SFCVueRenderListResult, SFCVueRenderResult } from '@/services/render/sfc/sfc-vue-render.type';
export declare function renderSFCNodes(h: SFCVueRenderH, nodes: RComponentSFC_IR_Node[] | undefined, context: SFCVueRenderContext): SFCVueRenderListResult;
export declare function renderSFCNode(h: SFCVueRenderH, node: RComponentSFC_IR_Node, context: SFCVueRenderContext): SFCVueRenderResult;
```

## src/ui/render/sfc/SFCRender_Number.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Number.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Number.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Number: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Select.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Select.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Select.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Select: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Table.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Table.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Table.ts)

```ts
import type { SFCVueRenderFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Table: SFCVueRenderFunction;
export declare function normalizeSFCTableRows(value: unknown): Record<string, unknown>[];
export declare function createInitialTableVisibility<T extends {
    key: string;
}>(defaultHidden: readonly string[], columns: readonly T[]): Record<string, boolean>;
export declare function filterVisibleTableColumns<T extends {
    key: string;
}>(columns: readonly T[], visibility: Readonly<Record<string, boolean>>): T[];
export declare function applyRowSnapshots(rows: Record<string, unknown>[], patches: Array<{
    itemIndex: number | null;
    itemKey: unknown;
    itemSnapshot: unknown;
}>, rowKey: string): Record<string, unknown>[];
```

## src/ui/render/sfc/SFCRender_TableAlignment.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_TableAlignment.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_TableAlignment.ts)

```ts
export type SFCTableCellAlign = 'left' | 'center' | 'right';
export type SFCTableCellVerticalAlign = 'top' | 'middle' | 'bottom';
export interface SFCTableCellAlignment {
    horizontal: SFCTableCellAlign;
    vertical: SFCTableCellVerticalAlign;
}
export declare function normalizeSFCTableCellAlignment(horizontal: unknown, vertical: unknown): SFCTableCellAlignment;
```

## src/ui/render/sfc/SFCRender_TableMenu.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_TableMenu.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_TableMenu.ts)

```ts
import type { ComponentSFCTableMenuDescriptor, ContextMenuDescriptor } from '@endge/core';
import type { SFCVueRenderContext } from '@/services/render/sfc/sfc-vue-render.type';
export declare function resolveSFCTableMenu(descriptor: ComponentSFCTableMenuDescriptor | null, context: SFCVueRenderContext): ContextMenuDescriptor | null;
```

## src/ui/render/sfc/SFCRender_TableStyle.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_TableStyle.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_TableStyle.ts)

```ts
import type { SFCVueRenderContext } from '@/services/render/sfc/sfc-vue-render.type';
export type SFCTablePublicPart = 'grid' | 'header' | 'header-cell' | 'header-content' | 'body' | 'row' | 'cell' | 'cell-content' | 'group-row';
export interface SFCTableMarkerAttrs extends Record<string, unknown> {
    'part': SFCTablePublicPart;
    'data-endge-part': SFCTablePublicPart;
    'class': string[];
}
export interface SFCTableMarkers {
    context: SFCVueRenderContext;
    grid: SFCTableMarkerAttrs;
    header: SFCTableMarkerAttrs;
    body: SFCTableMarkerAttrs;
    row: SFCTableMarkerAttrs;
    groupRow: SFCTableMarkerAttrs;
}
export interface SFCTableColumnMarkers {
    headerCell: SFCTableMarkerAttrs;
    headerContent: SFCTableMarkerAttrs;
    cell: SFCTableMarkerAttrs;
    cellContent: SFCTableMarkerAttrs;
}
export interface SFCTablePublicSurface {
    attrs: SFCTableMarkerAttrs;
}
export interface SFCTableStyleContract {
    context: SFCVueRenderContext;
    markers: SFCTableMarkers;
    grid: SFCTablePublicSurface;
    header: SFCTablePublicSurface;
    body: SFCTablePublicSurface;
    groupRow: SFCTablePublicSurface;
}
export interface SFCTableColumnStyleSurfaces {
    headerCell: SFCTablePublicSurface;
    headerContent: SFCTablePublicSurface;
}
export interface SFCTableCellStyleSurfaces {
    cell: SFCTablePublicSurface;
    cellContent: SFCTablePublicSurface;
}
export declare const SFC_TABLE_ROW_CLASS_FIELD = "__endgeStyleRowClass";
export declare function createSFCTableMarkers(context: SFCVueRenderContext): SFCTableMarkers;
export declare function createSFCTableColumnMarkers(markers: SFCTableMarkers, columnCount: number): SFCTableColumnMarkers[];
export declare function createSFCTableStyleContract(context: SFCVueRenderContext): SFCTableStyleContract;
export declare function createSFCTableColumnStyleSurfaces(contract: SFCTableStyleContract, columnCount: number): SFCTableColumnStyleSurfaces[];
export declare function decorateSFCTableRowWindow(rows: readonly Record<string, unknown>[], columnCount: number, contract: SFCTableStyleContract, _startIndex: number, _totalRowCount: number): Record<string, unknown>[];
export declare function getSFCTableRowAttrs(row: Record<string, unknown>, states?: Iterable<string>): SFCTableMarkerAttrs;
export declare function getSFCTableCellStyleSurfaces(row: Record<string, unknown>, columnIndex: number, states?: Iterable<string>): SFCTableCellStyleSurfaces | null;
```

## src/ui/render/sfc/SFCRender_Text.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Text.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Text.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Text: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Textarea.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Textarea.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Textarea.ts)

```ts
import type { SFCVueRenderAdapterFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Textarea: SFCVueRenderAdapterFunction;
```

## src/ui/render/sfc/SFCRender_Tooltip.ts

Исходный модуль: [src/ui/render/sfc/SFCRender_Tooltip.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/render/sfc/SFCRender_Tooltip.ts)

```ts
import type { SFCVueRenderFunction } from '@/services/render/sfc/sfc-vue-render.type';
export declare const SFCRender_Tooltip: SFCVueRenderFunction;
```

## src/ui/table/tanstack-table.types.ts

Исходный модуль: [src/ui/table/tanstack-table.types.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/table/tanstack-table.types.ts)

```ts
import type { ComponentSFCEventBoundary, ComponentSFCTableColumnMenuDescriptor, ComponentSFCTableColumnPinMode, ComponentSFCTableColumnPinStateItem, ComponentSFCTableRowMenuDescriptor, ComponentSFCTableSortComparator, ComponentSFCTableSortMode, ComponentSFCTableSortStateItem, RComponentSFC_IR_ElementNode, RComponentSFC_IR_EventBinding, RComponentSFC_IR_Node, TableCellSelectionMode, TableSelectionMode, TableSelectionTrigger, TableViewportOptions } from '@endge/core';
import type { SFCVueRenderContext, SFCVueRenderResult, SFCVueRuntimeStateController } from '@/services/render/sfc/sfc-vue-render.type';
import type { SFCTableCellAlignment } from '@/ui/render/sfc/SFCRender_TableAlignment';
import type { SFCTableColumnStyleSurfaces, SFCTableStyleContract } from '@/ui/render/sfc/SFCRender_TableStyle';
export interface EndgeTanStackTableColumnSort {
    sortable: boolean;
    comparator: ComponentSFCTableSortComparator;
    paths: string[];
}
export interface EndgeTanStackTableColumn {
    index: number;
    key: string;
    title: string;
    width: number | null;
    minWidth: number;
    maxWidth: number;
    pinnable: boolean;
    alignment: SFCTableCellAlignment;
    metadata?: Readonly<Record<string, unknown>>;
    cellMenu?: ComponentSFCTableRowMenuDescriptor;
    sort: EndgeTanStackTableColumnSort | null;
    cellNode: RComponentSFC_IR_ElementNode | null;
    cellNodes: RComponentSFC_IR_Node[];
    styleSurfaces: SFCTableColumnStyleSurfaces;
}
export type EndgeTanStackTablePaging = 'pages' | 'virtual';
export interface EndgeTanStackTableProps extends TableViewportOptions {
    boundaryId: string;
    nodeId?: string;
    tableRef?: string | null;
    tableId: string;
    tableStateScope?: string;
    eventBoundary?: ComponentSFCEventBoundary | null;
    eventBindings?: RComponentSFC_IR_EventBinding[];
    selectionMode?: TableSelectionMode;
    selectionTrigger?: TableSelectionTrigger;
    cellSelectionMode?: TableCellSelectionMode;
    runtimeState: SFCVueRuntimeStateController | null;
    columns: EndgeTanStackTableColumn[];
    declaredColumnKeys?: string[];
    source: Record<string, unknown>[];
    styleContract: SFCTableStyleContract;
    rowKey: string;
    sortMode: ComponentSFCTableSortMode;
    pinMode: ComponentSFCTableColumnPinMode;
    columnMenu: ComponentSFCTableColumnMenuDescriptor;
    rowMenu?: ComponentSFCTableRowMenuDescriptor;
    menuContext?: SFCVueRenderContext;
    defaultSort: ComponentSFCTableSortStateItem[];
    defaultPin: ComponentSFCTableColumnPinStateItem[];
    defaultHidden: string[];
    rowSize: number;
    paging?: EndgeTanStackTablePaging;
    pageSize?: number;
    pageSizes?: number[];
    lazy?: boolean;
    renderVersion: number;
    renderCell: (column: EndgeTanStackTableColumn, row: Record<string, unknown>, rowIndex: number, rowId: string) => SFCVueRenderResult;
}
```

## src/ui/timeline/timeline-grid.ts

Исходный модуль: [src/ui/timeline/timeline-grid.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-grid.ts)

```ts
export declare function resolveTimelineGrid(input: unknown): {
    type: "striped" | "plain";
    horizontal: {
        accent: string;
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
        accent: string;
    };
};
```

## src/ui/timeline/timeline-group-context.ts

Исходный модуль: [src/ui/timeline/timeline-group-context.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-group-context.ts)

```ts
import type { TimelineChart } from '@nova-lab/timeline';
import type { InjectionKey, Ref } from 'vue';
import type { TimelineViewportRange } from './timeline-input';
type TimelineHandle = ReturnType<typeof TimelineChart.mount>;
export interface TimelineGroupContext {
    labelWidth: Readonly<Ref<number | undefined>>;
    resizeLabels: (width: number) => void;
    height: (key: string) => number | undefined;
    resize: (key: string, height: number) => void;
    attach: (key: string, handle: TimelineHandle, api: typeof TimelineChart) => () => void;
    viewport: () => TimelineViewportRange | undefined;
}
export declare const timelineGroupKey: InjectionKey<TimelineGroupContext>;
export declare const timelinePreviewInteractionKey: InjectionKey<Readonly<Ref<boolean>>>;
export declare const timelinePreviewGroupsHiddenKey: InjectionKey<Readonly<Ref<boolean>>>;
export declare const timelinePreviewFocusKey: InjectionKey<Readonly<Ref<{
    sourceStart: number;
    chartKey?: string;
} | undefined>>>;
export interface TimelinePreviewSelection {
    id: string;
    kind: 'task' | 'summary' | 'background' | 'group' | 'point' | 'link';
}
export declare const timelinePreviewSelectionKey: InjectionKey<(chartKey: string, selection?: TimelinePreviewSelection) => void>;
export {};
```

## src/ui/timeline/timeline-presets.ts

Исходный модуль: [src/ui/timeline/timeline-presets.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-presets.ts)

```ts
import type { ModuleReference, ModuleTimelinePresetDescriptor, RuntimeScope, TimelinePresetDefinition, TimelineRecipeLayout, TimelineRecipeTarget } from '@endge/core';
import type { TimelineChartHandle, TimelineChartMountConfig } from '@nova-lab/timeline';
interface TimelinePresetFieldBase {
    label: string;
}
export type TimelinePresetField = TimelinePresetFieldBase & ({
    type: 'boolean';
    default?: boolean;
} | {
    type: 'number';
    default?: number;
} | {
    type: 'string' | 'color';
    default?: string;
    values?: readonly string[];
});
export interface TimelinePresetDescriptor extends ModuleTimelinePresetDescriptor {
    fields: Readonly<Record<string, TimelinePresetField>>;
    compact?: boolean;
}
export interface TimelinePresetContext {
    settings: Readonly<Record<string, unknown>>;
    collapsed: boolean;
}
export interface TimelinePresetEditableRecipe {
    name?: string;
    kind?: string;
    target?: TimelineRecipeTarget;
    when?: string;
    recipe: TimelineRecipeLayout;
}
export interface TimelinePresetProvider {
    editableRecipes?: Readonly<Record<string, TimelinePresetEditableRecipe>>;
    columnHeaders?: Readonly<Record<string, NonNullable<NonNullable<TimelineChartMountConfig['visuals']>['groupColumnHeader']>>>;
    configure?: (context: TimelinePresetContext) => Partial<Omit<TimelineChartMountConfig, 'id'>>;
    mounted?: (chart: TimelineChartHandle, context: TimelinePresetContext) => void | (() => void);
}
export interface TimelinePresetEntry {
    descriptor: TimelinePresetDescriptor;
    provider?: TimelinePresetProvider;
    definition?: TimelinePresetDefinition;
}
export declare function registerTimelinePreset(descriptor: TimelinePresetDescriptor, provider?: TimelinePresetProvider): () => void;
export declare function listTimelinePresets(scope?: RuntimeScope | null): TimelinePresetDescriptor[];
export declare function resolveTimelinePresetContribution(scope: RuntimeScope | null, name: string, workspaceOnly?: boolean): {
    value: TimelinePresetEntry;
    visualToken?: string;
    reference?: Readonly<ModuleReference>;
} | undefined;
export declare function compatibleTimelinePresetSettings(descriptor: TimelinePresetDescriptor | undefined, stored: Readonly<Record<string, unknown>>): Record<string, unknown>;
export declare function resolveTimelinePreset(name: unknown, settings: unknown, entry?: TimelinePresetEntry, stored?: Record<string, unknown>): {
    provider: TimelinePresetProvider;
    definition: TimelinePresetDefinition | undefined;
    managed: string[];
    compact: boolean;
    settings: Readonly<{
        [k: string]: {} | undefined;
    }>;
} | undefined;
export {};
```

## src/ui/timeline/timeline-recipe-drawing.ts

Исходный модуль: [src/ui/timeline/timeline-recipe-drawing.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-recipe-drawing.ts)

```ts
import type { ResolvedTimelineRecipeStyle, TimelineRecipeBounds, TimelineRecipeFill, TimelineRecipeGeometry, TimelineRecipeLayout, TimelineRecipeRect, TimelineRecipeStyleValues } from '@endge/core';
import type { TimelineVisualPrimitive } from '@nova-lab/timeline';
import type { TimelineTextPaint } from './timeline-recipe-text';
export type TimelineRecipeDrawing<Fill extends TimelineRecipeFill = TimelineRecipeFill> = (TimelineRecipeBounds & {
    type: 'rect';
    fill: Fill;
    radius: number;
    opacity?: number;
}) | (TimelineRecipeBounds & {
    type: 'text';
    value: string;
    style: TimelineTextPaint;
    align?: Extract<TimelineVisualPrimitive, {
        type: 'text';
    }>['align'];
    ellipsis?: boolean;
    lineHeight?: number;
}) | Extract<TimelineVisualPrimitive, {
    type: 'image' | 'border';
}>;
export declare function timelineRecipeInset(padding: number, width: number): number;
export declare function hitTestTimelineRecipeBlocks(blocks: readonly TimelineRecipeRect[], geometry: TimelineRecipeGeometry, x: number, y: number, hidden: (block: TimelineRecipeRect) => boolean): string | null;
export declare function createTimelineRecipeDrawing(recipe: TimelineRecipeLayout): (datum: object, evaluate: (source: string) => unknown, textColor?: string, previewStyles?: Readonly<Record<string, ResolvedTimelineRecipeStyle>>) => {
    styled: Map<string, TimelineRecipeRect>;
    styles: Record<string, Partial<TimelineRecipeStyleValues>>;
    elements: Map<string, import("@endge/core").TimelineRecipeElement>;
    text: (id: string) => import("@endge/core").TimelineRecipeContent | undefined;
    textValue: (value: NonNullable<ReturnType<(id: string) => import("@endge/core").TimelineRecipeContent | undefined>>) => string;
    baseline: (id: string, width: number, height: number) => number | undefined;
    evaluate: (source: string) => unknown;
};
type PreparedRecipeDrawing = ReturnType<ReturnType<typeof createTimelineRecipeDrawing>>;
export declare function drawTimelineRecipe(prepared: PreparedRecipeDrawing, geometry: TimelineRecipeGeometry, options?: {
    insets?: Readonly<Record<string, number>>;
    nativeText?: boolean;
}): TimelineRecipeDrawing<string>[];
type ResolveRecipeFill = (fill: Exclude<TimelineRecipeFill, string>) => Extract<TimelineVisualPrimitive, {
    type: 'rect';
}>['color'] | undefined;
export declare function timelineRecipeDrawingPrimitives(drawing: readonly TimelineRecipeDrawing<string>[], x: number, y: number): TimelineVisualPrimitive[];
export declare function timelineRecipeDrawingPrimitives(drawing: readonly TimelineRecipeDrawing[], x: number, y: number, resolveFill: ResolveRecipeFill): TimelineVisualPrimitive[];
export {};
```

## src/ui/timeline/timeline-recipe-element.ts

Исходный модуль: [src/ui/timeline/timeline-recipe-element.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-recipe-element.ts)

```ts
import type { TimelineRecipeBounds, TimelineRecipeRect, TimelineRecipeShape } from '@endge/core';
export declare function timelineRecipeElementAsset(shape: TimelineRecipeShape, item: TimelineRecipeRect, bounds: TimelineRecipeBounds, clip: TimelineRecipeBounds): HTMLCanvasElement | undefined;
```

## src/ui/timeline/timeline-recipe-text.ts

Исходный модуль: [src/ui/timeline/timeline-recipe-text.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-recipe-text.ts)

```ts
import type { TimelineRecipeContent, TimelineRecipeTextStyle } from '@endge/core';
export interface TimelineTextPaint {
    color: string;
    family: string;
    size: number;
    bold?: boolean;
    italic?: boolean;
}
export declare function timelineRecipeTextPaint(style?: TimelineRecipeTextStyle): TimelineTextPaint;
type Run = TimelineTextPaint & {
    value: string;
};
interface Paragraph {
    runs: Run[];
    gap: number;
}
export declare function timelineTextParagraphs(value: string, format: 'text' | 'markdown', style: TimelineTextPaint): Paragraph[];
export declare function wrapTimelineText(paragraph: Paragraph, width: number): Array<Array<Run & {
    width: number;
}>>;
export declare function measureTimelineRecipeText(content: TimelineRecipeContent, value: string, width: number): {
    height: number;
    runs: {
        x: number;
        y: number;
        width: number;
        height: number;
        value: string;
        style: TimelineTextPaint;
    }[];
};
export declare function timelineRecipeTextBaseline(content: TimelineRecipeContent | undefined, width: number, height: number, wrappedValue?: string, editorScale?: number): number | undefined;
export declare function timelineRecipeTextAsset(content: TimelineRecipeContent, value: string, width: number, height: number): HTMLCanvasElement | undefined;
export {};
```

## src/ui/timeline/timeline-task-recipes.ts

Исходный модуль: [src/ui/timeline/timeline-task-recipes.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-task-recipes.ts)

```ts
import type { RComponentSFC_IR_ElementNode, SFCExpressionEvaluationContext, TimelineMarkerArea, TimelinePresetRecipe, TimelineRecipeFill, TimelineRecipeLayout, TimelineRecipeTooltip, TimelineTooltipDefinition } from '@endge/core';
import type { NovaAssets, NovaThemeDefinition } from '@nova-lab/core';
import type { TimelineChartMountConfig, TimelineGroupInput, TimelineMarker, TimelineTaskInput, TimelineTaskRecipe, TimelineTimeScaleZoomLevel } from '@nova-lab/timeline';
import type { InjectionKey, Ref } from 'vue';
import type { resolveTimelineGrid } from './timeline-grid';
import type { ConfiguredMarkerPosition } from './timeline-markers';
import type { TimelinePresetProvider } from './timeline-presets';
import type { SFCVueRenderContext } from '@/services/render/sfc/sfc-vue-render.type';
type ChartOptions = NonNullable<TimelineChartMountConfig['options']>;
type ChartData = NonNullable<TimelineChartMountConfig['data']>;
type TaskProfiles = NonNullable<TimelineChartMountConfig['taskProfiles']>;
export interface TimelineRecipeTooltipOverrides {
    recipe?: TimelineRecipeTooltip;
    base?: TimelineRecipeTooltip;
    variants: ReadonlyMap<string, TimelineRecipeTooltip>;
    evaluate: (source: string, task: TimelineTaskInput, timeline?: object) => unknown;
}
type TaskProfileSelector = NonNullable<NonNullable<ChartOptions['profiles']>['tasks']>['by'];
export interface TimelineRecipeChartPreview {
    sourceStart: number;
    chartKey: string;
    title?: string;
    data: ChartData;
    sourceData?: ChartData;
    presetName?: string;
    presetResolved: boolean;
    presetError?: string;
    presetOptions?: ChartOptions;
    presetModuleVersion?: string;
    presetHeight?: number | string;
    presetPortable?: boolean;
    timeScaleWindowMs?: Readonly<Ref<number | undefined>>;
    timeScaleRange?: Readonly<Ref<{
        start: number;
        end: number;
    } | undefined>>;
    timeScaleManualZoom?: Readonly<Ref<boolean>>;
    focusTimeScaleWindow?: (durationMs: number) => void;
    setTimeScalePreviewLevels?: (levels: TimelineTimeScaleZoomLevel[] | undefined) => void;
    timeScaleLocale?: string;
    grid?: ReturnType<typeof resolveTimelineGrid>;
    gridThemeTokens?: NovaThemeDefinition['tokens'];
    profiles: readonly string[];
    editableRecipes?: TimelinePresetProvider['editableRecipes'];
    defaultProfile?: string;
    profileByTask: ReadonlyMap<string, string>;
    taskHeight?: number;
    markerTimezone?: string;
    markerLocale?: string;
    markerTimes?: ReadonlyMap<string, number>;
    liveMarkerTimes?: Readonly<Ref<ReadonlyMap<string, number>>>;
    placeConfiguredMarker?: (kind: 'line' | 'range', complete: (position?: ConfiguredMarkerPosition) => void, area?: TimelineMarkerArea) => (() => void) | undefined;
    personalMarkers?: {
        items: Readonly<Ref<readonly TimelineMarker[]>>;
        begin: (kind: 'line' | 'range') => void;
        remove: (id: string) => void;
    };
    sortHeaders?: ReadonlyArray<string>;
    sortIssue?: string;
    inspectSortSample?: (collection: 'groups' | 'tasks', id?: string) => {
        keys: unknown[];
        passed: boolean;
    } | undefined;
    inspectSortFilters?: () => {
        groups: {
            total: number;
            matched: number;
        };
        tasks: {
            total: number;
            matched: number;
        };
    };
    focusMarker?: (time: number) => void;
    pinTooltip?: (id: string, definition: TimelineTooltipDefinition, focus: boolean) => boolean;
    unpinTooltip?: () => void;
    focusGroup?: (id: string) => void;
    setGroupExpanded?: (id: string, expanded: boolean) => void;
    groupColumns?: readonly {
        id: string;
        title: string;
    }[];
    sampleGroupCell?: (column: string, group?: TimelineGroupInput) => {
        value: string;
        width: number;
        height: number;
    } | undefined;
    sampleGroupRow?: (group?: TimelineGroupInput) => {
        width: number;
        height: number;
    } | undefined;
    sourceGroups?: ChartData['groups'];
    inspectGroupAppearance?: (column: string, group: TimelineGroupInput) => string | undefined;
    expressionBindings?: Readonly<Record<string, unknown>>;
    expressionContext?: SFCExpressionEvaluationContext;
}
export declare const timelineRecipePreviewKey: InjectionKey<(preview: TimelineRecipeChartPreview) => () => void>;
export declare function createRecipeAssets(api: typeof NovaAssets, namespace: string): {
    fill: (fill: TimelineRecipeFill) => string;
    ref: (fill: TimelineRecipeFill) => import("@nova-lab/core").NovaAssetRef<"fill"> | undefined;
    bundle: () => import("@nova-lab/core").NovaAssetBundle<Record<string, import("@nova-lab/core").NovaAssetDescriptor>, Record<string, import("@nova-lab/core").NovaAssetDescriptor>, Record<string, import("@nova-lab/core").NovaAssetDescriptor>, Record<string, import("@nova-lab/core").NovaAssetDescriptor>> | undefined;
};
export declare function createTimelineTaskRenderRecipe(authored: TimelineRecipeLayout, assets?: Pick<ReturnType<typeof createRecipeAssets>, 'fill'>, evaluate?: (source: string, task: TimelineTaskInput) => unknown, recipeId?: string): TimelineTaskRecipe<TimelineGroupInput, TimelineTaskInput>;
export declare function inheritedTimelineProfile(base: Partial<TimelineChartMountConfig>, options: ChartOptions, task: TimelineTaskInput): string | undefined;
export declare function inheritedTimelineBackgroundProfile(base: Partial<TimelineChartMountConfig>, options: ChartOptions, task: TimelineTaskInput): string | undefined;
export declare function createTimelineRecipeProfiles(base: Partial<TimelineChartMountConfig>, options: ChartOptions, nodes: readonly RComponentSFC_IR_ElementNode[], current: () => {
    data: ChartData;
    context?: SFCVueRenderContext;
}, assetApi: typeof NovaAssets, assetNamespace: string, replacements?: readonly RComponentSFC_IR_ElementNode[]): {
    taskProfiles: TaskProfiles;
    select: NonNullable<TaskProfileSelector>;
    selectBackground?: NonNullable<TaskProfileSelector>;
    assets?: ReturnType<typeof assetApi.define>;
    tooltips: ReadonlyMap<string, TimelineRecipeTooltipOverrides>;
} | undefined;
export declare function compileTimelinePresetRecipe(recipe: TimelinePresetRecipe, propNames: readonly string[], localNames: readonly string[]): RComponentSFC_IR_ElementNode;
export {};
```

## src/ui/timeline/timeline-tooltip-layout.ts

Исходный модуль: [src/ui/timeline/timeline-tooltip-layout.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-tooltip-layout.ts)

```ts
import type { TimelineTooltipDefinition } from '@endge/core';
import type { TimelineRecipeDrawing } from './timeline-recipe-drawing';
export declare function layoutTimelineTooltip(authored: TimelineTooltipDefinition, evaluate: (source: string) => unknown, maxWidth?: number, maxHeight?: number, task?: object): {
    width: number;
    height: number;
    drawing: TimelineRecipeDrawing[];
} | null;
```

## src/ui/timeline/timeline-tooltip-recipe.ts

Исходный модуль: [src/ui/timeline/timeline-tooltip-recipe.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-tooltip-recipe.ts)

```ts
import type { ResolvedTimelineRecipeStyle, TimelineTooltipLayoutContent } from '@endge/core';
import type { TimelineRecipeDrawing } from './timeline-recipe-drawing';
import { timelineRecipeInset as timelineTooltipInset } from './timeline-recipe-drawing';
export { timelineTooltipInset };
export declare function measureTimelineTooltipRecipe(content: TimelineTooltipLayoutContent, width: number, evaluate: (source: string) => unknown, task: object, maxHeight?: number, previewStyles?: Readonly<Record<string, ResolvedTimelineRecipeStyle>>): {
    height: number;
    geometry: import("@endge/core").TimelineRecipeGeometry;
    styled: Map<string, import("@endge/core").TimelineRecipeRect>;
    styles: Record<string, Partial<import("@endge/core").TimelineRecipeStyleValues>>;
    elements: Map<string, import("@endge/core").TimelineRecipeElement>;
    text: (id: string) => import("@endge/core").TimelineRecipeContent | undefined;
    textValue: (value: NonNullable<ReturnType<(id: string) => import("@endge/core").TimelineRecipeContent | undefined>>) => string;
    prepared: {
        styled: Map<string, import("@endge/core").TimelineRecipeRect>;
        styles: Record<string, Partial<import("@endge/core").TimelineRecipeStyleValues>>;
        elements: Map<string, import("@endge/core").TimelineRecipeElement>;
        text: (id: string) => import("@endge/core").TimelineRecipeContent | undefined;
        textValue: (value: NonNullable<ReturnType<(id: string) => import("@endge/core").TimelineRecipeContent | undefined>>) => string;
        baseline: (id: string, width: number, height: number) => number | undefined;
        evaluate: (source: string) => unknown;
    };
    insets: {
        [k: string]: number;
    } | undefined;
};
export declare function drawTimelineTooltipRecipe(content: TimelineTooltipLayoutContent, width: number, evaluate: (source: string) => unknown, task: object, maxHeight: number): {
    height: number;
    drawing: TimelineRecipeDrawing[];
};
```

## src/ui/timeline/timeline-tooltips.ts

Исходный модуль: [src/ui/timeline/timeline-tooltips.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/ui/timeline/timeline-tooltips.ts)

```ts
import type { SFCExpressionEvaluationContext, TimelineRecipeFill, TimelineTooltipDefinition, TimelineTooltipSettings, TimelineTooltipTiming } from '@endge/core';
import type { TimelineGroupInput, TimelineTaskInput, TimelineTooltipOptions, TimelineTooltipSpec } from '@nova-lab/timeline';
import type { compileTimelineGroupAppearance } from './timeline-group-appearance';
import type { createRecipeAssets, TimelineRecipeTooltipOverrides } from './timeline-task-recipes';
export declare function prepareTimelineTooltips(settings: TimelineTooltipSettings, props: string[], locals: string[], definitions?: readonly (TimelineTooltipDefinition & {
    when?: string;
})[]): {
    settings: TimelineTooltipSettings;
    evaluate: (source: string, context: SFCExpressionEvaluationContext | undefined, task: object | null, group: unknown, timeline?: object, cellValue?: unknown) => unknown;
};
export declare function timelineTooltipFills(settings: TimelineTooltipSettings | undefined, overrides?: readonly TimelineTooltipDefinition[]): TimelineRecipeFill[];
export declare function createTimelineTooltipSpec(definition: TimelineTooltipDefinition, evaluate: (source: string) => unknown, assets: ReturnType<typeof createRecipeAssets>, task?: object, timing?: TimelineTooltipTiming): TimelineTooltipSpec;
export declare function timelineTooltipResolver(prepared: ReturnType<typeof prepareTimelineTooltips> | undefined, getContext: () => SFCExpressionEvaluationContext | undefined, assets: ReturnType<typeof createRecipeAssets>, overrides?: ReadonlyMap<string, TimelineRecipeTooltipOverrides>, columns?: ReturnType<typeof compileTimelineGroupAppearance>, columnExpressions?: ReturnType<typeof prepareTimelineTooltips>, nativeFallback?: boolean): NonNullable<TimelineTooltipOptions<TimelineGroupInput, TimelineTaskInput>['resolveHover']>;
```
