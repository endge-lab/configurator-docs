---
description: "TypeScript-декларации @endge/ui-vue 3.7.0-dev.108, группа domain; исходных модулей: 1."
---

# @endge/ui-vue: domain

Версия source: 3.7.0-dev.108. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/ui-vue); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [a232c70734f8d4f64215e77504d62db300d7bbb4](https://github.com/endge-lab/ui-vue/tree/a232c70734f8d4f64215e77504d62db300d7bbb4).

## src/domain/types/filter-renderer.type.ts

Исходный модуль: [src/domain/types/filter-renderer.type.ts](https://github.com/endge-lab/ui-vue/blob/a232c70734f8d4f64215e77504d62db300d7bbb4/src/domain/types/filter-renderer.type.ts)

```ts
import type { FilterViewRenderModel, FilterViewRuntimeHost } from '@endge/core';
export interface EndgeFilterRendererProps {
    runtime?: FilterViewRuntimeHost | null;
    model?: FilterViewRenderModel;
    readonly?: boolean;
}
```
