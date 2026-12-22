---
description: "TypeScript-декларации @endge/ui-vue 3.8.0-dev.109, группа domain; исходных модулей: 1."
---

# @endge/ui-vue: domain

Версия source: 3.8.0-dev.109. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/ui-vue); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [96846e0ceefadc7e87d4b40084f8510ba8a7d8b7](https://github.com/endge-lab/ui-vue/tree/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7).

## src/domain/types/filter-renderer.type.ts

Исходный модуль: [src/domain/types/filter-renderer.type.ts](https://github.com/endge-lab/ui-vue/blob/96846e0ceefadc7e87d4b40084f8510ba8a7d8b7/src/domain/types/filter-renderer.type.ts)

```ts
import type { FilterViewRenderModel, FilterViewRuntimeHost } from '@endge/core';
export interface EndgeFilterRendererProps {
    runtime?: FilterViewRuntimeHost | null;
    model?: FilterViewRenderModel;
    readonly?: boolean;
}
```
