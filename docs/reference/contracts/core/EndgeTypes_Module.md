---
description: "TypeScript-декларации @endge/core 1.11.0-dev.47, группа EndgeTypes_Module; исходных модулей: 1."
---

# @endge/core: EndgeTypes_Module

Версия source: 1.11.0-dev.47. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/core); сама ссылка не подтверждает snapshot этого контракта. Source checkout содержит незакоммиченные изменения; публикация этого кандидата не подтверждена. Публичный snapshot данного source-контракта не подтверждён; относительные пути ниже относятся к source-кандидату, а не к repository main.

## src/features/core/modules/EndgeTypes_Module.ts

Исходный модуль: `src/features/core/modules/EndgeTypes_Module.ts`

```ts
import { RType } from '@/features/core/modules/domain/entities/RType';
import { EndgeModule } from '@/features/federation/EndgeModule';
export declare class EndgeTypes_Module extends EndgeModule {
    constructor();
    listBuiltins(): RType[];
    listResolved(): RType[];
    getCodeDefinition(identity: string): RType | null;
    getDefinition(identity: string): RType | null;
}
```
