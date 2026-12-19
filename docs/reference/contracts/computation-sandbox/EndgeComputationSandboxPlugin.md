---
description: "TypeScript-декларации @endge/computation-sandbox 1.0.4-dev.12, группа EndgeComputationSandboxPlugin; исходных модулей: 1."
---

# @endge/computation-sandbox: EndgeComputationSandboxPlugin

Версия source: 1.0.4-dev.12. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/computation-sandbox); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [cede5946635ffdfd458cd651f2a02ea44cd400c7](https://github.com/endge-lab/computation-sandbox/tree/cede5946635ffdfd458cd651f2a02ea44cd400c7).

## src/EndgeComputationSandboxPlugin.ts

Исходный модуль: [src/EndgeComputationSandboxPlugin.ts](https://github.com/endge-lab/computation-sandbox/blob/cede5946635ffdfd458cd651f2a02ea44cd400c7/src/EndgeComputationSandboxPlugin.ts)

```ts
import type { EndgePlugin } from '@endge/core';
import { EndgeComputationSandbox_Module } from './modules/EndgeComputationSandbox_Module';
declare module '@endge/core' {
    interface EndgeExtensions {
        readonly computationSandbox: EndgeComputationSandbox_Module;
    }
}
export declare const EndgeComputationSandboxPlugin: EndgePlugin;
```
