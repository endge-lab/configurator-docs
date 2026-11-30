---
description: "TypeScript-декларации @endge/ui-vue 2.6.0-dev.50, группа domain; исходных модулей: 1."
---

# @endge/ui-vue: domain

Версия source: 2.6.0-dev.50. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/ui-vue); сама ссылка не подтверждает snapshot этого контракта. Source checkout содержит незакоммиченные изменения; публикация этого кандидата не подтверждена. Публичный snapshot данного source-контракта не подтверждён; относительные пути ниже относятся к source-кандидату, а не к repository main.

## src/domain/types/filter-renderer.type.ts

Исходный модуль: `src/domain/types/filter-renderer.type.ts`

```ts
import type { FilterViewRenderModel, FilterViewRuntimeHost } from '@endge/core';
export interface EndgeFilterRendererProps {
    runtime?: FilterViewRuntimeHost | null;
    model?: FilterViewRenderModel;
    readonly?: boolean;
}
```
