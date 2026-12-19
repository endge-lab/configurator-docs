---
description: "TypeScript-декларации @endge/core 2.10.0-dev.89, группа updates; исходных модулей: 2."
---

# @endge/core: updates

Версия source: 2.10.0-dev.89. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/core); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [659e15e7a827288d988e0b3eb874096674e2cd06](https://github.com/endge-lab/core/tree/659e15e7a827288d988e0b3eb874096674e2cd06).

## src/features/core/modules/updates/EndgeUpdates_Module.ts

Исходный модуль: [src/features/core/modules/updates/EndgeUpdates_Module.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/modules/updates/EndgeUpdates_Module.ts)

```ts
import { EndgeModule } from '@/features/federation/EndgeModule';
export declare class EndgeUpdates_Module extends EndgeModule {
    applyUpdateForProfile(profileIdentity: string, message: unknown, opts?: {
        vars?: Record<string, string>;
    }): number;
}
```

## src/features/core/modules/updates/tools/ScheduleUpdate-sse-generator.ts

Исходный модуль: [src/features/core/modules/updates/tools/ScheduleUpdate-sse-generator.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/modules/updates/tools/ScheduleUpdate-sse-generator.ts)

```ts
export declare function runUpdates(): () => void;
```
