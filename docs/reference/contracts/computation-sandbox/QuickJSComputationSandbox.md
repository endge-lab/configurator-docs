---
description: "TypeScript-декларации @endge/computation-sandbox 1.0.4-dev.12, группа QuickJSComputationSandbox; исходных модулей: 1."
---

# @endge/computation-sandbox: QuickJSComputationSandbox

Версия source: 1.0.4-dev.12. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/computation-sandbox); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [cede5946635ffdfd458cd651f2a02ea44cd400c7](https://github.com/endge-lab/computation-sandbox/tree/cede5946635ffdfd458cd651f2a02ea44cd400c7).

## src/QuickJSComputationSandbox.ts

Исходный модуль: [src/QuickJSComputationSandbox.ts](https://github.com/endge-lab/computation-sandbox/blob/cede5946635ffdfd458cd651f2a02ea44cd400c7/src/QuickJSComputationSandbox.ts)

```ts
import type { ComputationSandboxAdapter, ComputationSandboxRequest } from '@endge/core';
export interface QuickJSComputationSandboxOptions {
    workerCount?: number;
    watchdogMs?: number;
}
export declare class QuickJSComputationSandbox implements ComputationSandboxAdapter {
    constructor(options?: QuickJSComputationSandboxOptions);
    execute(request: ComputationSandboxRequest): Promise<unknown>;
    dispose(): void;
}
export declare function createQuickJSComputationSandbox(options?: QuickJSComputationSandboxOptions): QuickJSComputationSandbox;
```
