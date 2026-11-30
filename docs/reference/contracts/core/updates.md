---
description: "TypeScript-декларации @endge/core 1.11.0-dev.47, группа updates; исходных модулей: 2."
---

# @endge/core: updates

Версия source: 1.11.0-dev.47. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/core); сама ссылка не подтверждает snapshot этого контракта. Source checkout содержит незакоммиченные изменения; публикация этого кандидата не подтверждена. Публичный snapshot данного source-контракта не подтверждён; относительные пути ниже относятся к source-кандидату, а не к repository main.

## src/features/core/modules/updates/EndgeUpdates_Module.ts

Исходный модуль: `src/features/core/modules/updates/EndgeUpdates_Module.ts`

```ts
import { EndgeModule } from '@/features/federation/EndgeModule';
export declare class EndgeUpdates_Module extends EndgeModule {
    applyUpdateForProfile(profileIdentity: string, message: unknown, opts?: {
        vars?: Record<string, string>;
    }): number;
}
```

## src/features/core/modules/updates/tools/ScheduleUpdate-sse-generator.ts

Исходный модуль: `src/features/core/modules/updates/tools/ScheduleUpdate-sse-generator.ts`

```ts
export declare function runUpdates(): () => void;
```
