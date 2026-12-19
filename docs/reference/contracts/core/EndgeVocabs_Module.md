---
description: "TypeScript-декларации @endge/core 2.10.0-dev.89, группа EndgeVocabs_Module; исходных модулей: 1."
---

# @endge/core: EndgeVocabs_Module

Версия source: 2.10.0-dev.89. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/core); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [659e15e7a827288d988e0b3eb874096674e2cd06](https://github.com/endge-lab/core/tree/659e15e7a827288d988e0b3eb874096674e2cd06).

## src/features/core/modules/EndgeVocabs_Module.ts

Исходный модуль: [src/features/core/modules/EndgeVocabs_Module.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/modules/EndgeVocabs_Module.ts)

```ts
import type { VocabCacheOperationResult, VocabLoadPolicy, VocabNetworkMode, VocabReference } from '@/features/core/modules/runtime/domain/vocab-cache.types';
import type { VocabSnapshotStorageFactory } from '@/features/core/modules/runtime/services/vocab/VocabSnapshotStore';
import { EndgeModule } from '@/features/federation/EndgeModule';
export interface VocabAcquireOptions {
    dataMode?: 'live' | 'mock';
    signal?: AbortSignal;
}
export interface VocabLoadOptions {
    throwOnError?: boolean;
    dataMode?: 'live' | 'mock';
    network?: VocabNetworkMode;
}
export declare class EndgeVocabs_Module extends EndgeModule {
    loading: boolean;
    reset(): void;
    useSnapshotStorage(factory: VocabSnapshotStorageFactory): void;
    flushSnapshots(): Promise<void>;
    getPath(identity: string, options?: Pick<VocabAcquireOptions, 'dataMode'>): string;
    init(): void;
    loadNamespace(namespace: string): Promise<void>;
    getNamespaceValues(namespace: string, vocabs?: string | null): Array<any>;
    getVocabsValues(namespace: string, vocabs: string): Array<any>;
    getValues(vocabs: string, options?: Pick<VocabAcquireOptions, 'dataMode'>): Array<any>;
    getSample(vocabIdentity: string, collectionSlug: string, limit?: number): Promise<any[]>;
    getValuesById(vocabId: string | number): Array<any>;
    hasCacheById(vocabId: string | number): boolean;
    clearCacheById(vocabId: string | number): void;
    acquire(vocabs: readonly VocabReference[], policy?: Partial<VocabLoadPolicy>, options?: VocabAcquireOptions): Promise<VocabCacheOperationResult[]>;
    refresh(vocabs: readonly VocabReference[]): Promise<VocabCacheOperationResult[]>;
    invalidate(vocabs: readonly VocabReference[]): VocabCacheOperationResult[];
    loadById(vocabId: string | number, limit?: number): Promise<void>;
    getSampleById(vocabId: string | number, limit?: number): Promise<any[]>;
    loadVocab(idOrIdentity: string | number, options?: VocabLoadOptions): Promise<any[]>;
    loadRawVocab(idOrIdentity: string | number, options?: {
        limit?: number;
        throwOnError?: boolean;
    }): Promise<unknown>;
}
```
