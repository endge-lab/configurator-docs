---
description: "TypeScript-декларации @endge/core 1.11.0-dev.47, группа federation; исходных модулей: 4."
---

# @endge/core: federation

Версия source: 1.11.0-dev.47. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/core); сама ссылка не подтверждает snapshot этого контракта. Source checkout содержит незакоммиченные изменения; публикация этого кандидата не подтверждена. Публичный snapshot данного source-контракта не подтверждён; относительные пути ниже относятся к source-кандидату, а не к repository main.

## src/features/federation/services/EndgeModuleController.ts

Исходный модуль: `src/features/federation/services/EndgeModuleController.ts`

```ts
export declare class EndgeModuleController {
    registerModule(key: string, module: any): void;
    init(): void;
    reset(): void;
}
```

## src/features/federation/services/EndgeSlotRegistry.ts

Исходный модуль: `src/features/federation/services/EndgeSlotRegistry.ts`

```ts
import type { VoidFunction } from '@endge/utils';
export declare class EndgeSlotRegistry<T extends {
    id?: string;
}> {
    add(item: T): VoidFunction;
    remove(item: T): void;
    list(): readonly T[];
    get(id: string): T | undefined;
    subscribe(cb: () => void): VoidFunction;
}
```

## src/features/federation/types/endge-modules.types.ts

Исходный модуль: `src/features/federation/types/endge-modules.types.ts`

```ts
export * from '@typedworks/federation';
```

## src/features/federation/types/federation.types.ts

Исходный модуль: `src/features/federation/types/federation.types.ts`

```ts
export * from '@typedworks/federation';
```
