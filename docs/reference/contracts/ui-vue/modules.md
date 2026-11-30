---
description: "TypeScript-декларации @endge/ui-vue 2.6.0-dev.50, группа modules; исходных модулей: 1."
---

# @endge/ui-vue: modules

Версия source: 2.6.0-dev.50. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/ui-vue); сама ссылка не подтверждает snapshot этого контракта. Source checkout содержит незакоммиченные изменения; публикация этого кандидата не подтверждена. Публичный snapshot данного source-контракта не подтверждён; относительные пути ниже относятся к source-кандидату, а не к repository main.

## src/modules/EndgeVue_Module.ts

Исходный модуль: `src/modules/EndgeVue_Module.ts`

```ts
import type { EndgeContextStateTransform, EndgeFederationContext, EndgePlugin, EndgeSFCRendererTag } from '@endge/core';
import type { Ref } from 'vue';
import type { SFCVueRenderAdapter, SFCVueRenderFunction } from '@/services/render/sfc/sfc-vue-render.type';
import { EndgeModule } from '@endge/core';
export declare class EndgeVue_Module extends EndgeModule {
    readonly debuggerCompatible = true;
    constructor(_adapter?: SFCVueRenderAdapter);
    setup(ctx?: EndgeFederationContext): void;
    build(): void;
    start(): void;
    reset(): void;
    useContextState<T>(key: string, defaultFactory: () => T, transform?: EndgeContextStateTransform<T>): Ref<T>;
    makeRaphRef<T>(path: string): Ref<T>;
    makeVocabRef<T>(vocab: string): Ref<T>;
}
declare module '@endge/core' {
    interface EndgeExtensions {
        readonly vue: EndgeVue_Module;
    }
}
export interface EndgeVuePluginOptions {
    defaultRenderers?: Readonly<Partial<Record<EndgeSFCRendererTag, SFCVueRenderFunction>>>;
}
export declare function createEndgeVuePlugin(options?: EndgeVuePluginOptions): EndgePlugin;
export declare const EndgeVuePlugin: EndgePlugin<import("@typedworks/federation").EndgeModuleDefinitions, import("@typedworks/federation").EndgeChildFederationDefinitions>;
```
