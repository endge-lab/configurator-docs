---
description: "TypeScript-декларации @endge/core 2.10.0-dev.89, группа bootstrap; исходных модулей: 10."
---

# @endge/core: bootstrap

Версия source: 2.10.0-dev.89. [Каталог package](./). [Repository — навигация](https://github.com/endge-lab/core); сама ссылка не подтверждает snapshot этого контракта. Source snapshot не является проверкой текущих npm tags или развёрнутого приложения. Проверенный опубликованный source snapshot: [659e15e7a827288d988e0b3eb874096674e2cd06](https://github.com/endge-lab/core/tree/659e15e7a827288d988e0b3eb874096674e2cd06).

## src/features/core/kernel/config/kernel.config.ts

Исходный модуль: [src/features/core/kernel/config/kernel.config.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/config/kernel.config.ts)

```ts
import type { EndgeMockProvider } from '@/features/core/modules/mock/domain/types/mock-data.type';
export { DEFAULT_FALLBACK_LOCALE, DEFAULT_LOCALE, DEFAULT_SCOPE, DEFAULT_THEME, DEFAULT_TIMEZONE, } from '@/features/core/kernel/constants/kernel.constants';
export declare const ENDGE_COMPILER_VERSION = "program-v5";
export declare const ENDGE_COMPILER_SPAN_GROUPS: {
    readonly COMPONENTS: "components";
    readonly TYPES: "types";
    readonly ACTIONS: "actions";
    readonly CONVERTERS: "converters";
    readonly QUERIES: "queries";
    readonly RAPH: "raph";
};
export declare const ENDGE_COMPUTATION_MAX_CALL_DEPTH = 32;
export declare const ENDGE_COMPUTATION_MAX_CALLS = 256;
export declare const CONTEXT_STORAGE_KEY = "endge:context:v2";
export declare const LEGACY_CONTEXT_STORAGE_KEY = "EndgeContext_Module";
export declare const LEGACY_THEME_STORAGE_KEY = "endge:theme";
export declare const LEGACY_TIMEZONE_STORAGE_KEY = "endge:isLocalTime";
export declare const ENDGE_CORE_MOCK_PROVIDERS: EndgeMockProvider[];
export declare const VARS_STORAGE_KEY = "endge:vars";
export declare const AUTH_STORAGE_KEY = "endge:auth";
export declare const STORAGE_VARS_KEY = "vars";
export declare const ENDGE_CONTEXT_RAPH_PATH = "context";
export declare const ENDGE_KEYBOARD_CONTEXT_RAPH_PATH = "context.input.keyboard";
declare const _default: {
    VARS_STORAGE_KEY: string;
    AUTH_STORAGE_KEY: string;
    STORAGE_VARS_KEY: string;
};
export default _default;
```

## src/features/core/kernel/constants/kernel.constants.ts

Исходный модуль: [src/features/core/kernel/constants/kernel.constants.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/constants/kernel.constants.ts)

```ts
export declare const DEFAULT_LOCALE = "en";
export declare const DEFAULT_FALLBACK_LOCALE = "en";
export declare const DEFAULT_THEME = "dark";
export declare const DEFAULT_TIMEZONE = "local";
export declare const DEFAULT_SCOPE: {
    readonly facetSelections: readonly [
    ];
    readonly userId: "anonymous";
};
```

## src/features/core/kernel/endge.ts

Исходный модуль: [src/features/core/kernel/endge.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/endge.ts)

```ts
import type { EndgeBootContext, EndgeBootMode } from '@/features/core/kernel/types/bootstrap.types';
import type { DeliveryFacetSelection } from '@/features/core/kernel/types/endge-bundle.types';
import type { DiagnosticsSnapshot } from '@/features/core/modules/diagnostics/domain/types/diagnostics.types';
import type { EndgeLiveDomainSnapshot } from '@/features/core/modules/domain/types/document/domain-snapshot.type';
import { EndgeProgram_Module } from '@/features/core/modules/program/EndgeProgram_Module';
declare const EndgeCore_base: import("@typedworks/federation").DefinedEndgeFederation<readonly [
    {
        readonly key: "context";
        readonly create: () => import("../modules/context/EndgeContext_Module").EndgeContext_Module;
        readonly after: "events";
    },
    {
        readonly key: "commands";
        readonly create: ({ getModule }: import("@typedworks/federation").EndgeModuleFactoryContext) => import("../modules/commands/EndgeCommands_Module").EndgeCommands_Module;
        readonly after: readonly [
            "context",
            "runtime"
        ];
    },
    {
        readonly key: "mock";
        readonly create: () => import("../modules/mock/EndgeMock_Module").EndgeMock_Module;
        readonly after: "context";
    },
    {
        readonly key: "domainRepository";
        readonly create: () => import("../modules/domain-repository/EndgeDomainRepository_Module").EndgeDomainRepository_Module;
        readonly after: "context";
    },
    {
        readonly key: "workspace";
        readonly create: () => import("../modules/workspace/EndgeWorkspace_Module").EndgeWorkspace_Module;
        readonly after: readonly [
            "context",
            "domainRepository"
        ];
    },
    {
        readonly key: "domain";
        readonly create: () => import("../modules/domain/EndgeDomain_Module").EndgeDomain_Module;
        readonly after: "domainRepository";
    },
    {
        readonly key: "types";
        readonly create: () => import("../modules/EndgeTypes_Module").EndgeTypes_Module;
        readonly after: "domain";
    },
    {
        readonly key: "configurationSchema";
        readonly create: () => import("../modules/configuration/EndgeConfigurationSchema_Module").EndgeConfigurationSchema_Module;
        readonly after: readonly [
            "workspace",
            "domain",
            "types",
            "source"
        ];
    },
    {
        readonly key: "configuration";
        readonly create: () => import("../modules/configuration/EndgeConfiguration_Module").EndgeConfiguration_Module;
        readonly after: readonly [
            "workspace",
            "domain",
            "context",
            "configurationSchema",
            "auth"
        ];
    },
    {
        readonly key: "diagnostics";
        readonly create: () => import("../modules/diagnostics/EndgeDiagnostics_Module").EndgeDiagnostics_Module;
        readonly after: "configuration";
    },
    {
        readonly key: "source";
        readonly create: () => import("../modules/source/EndgeSource_Module").EndgeSource_Module;
        readonly after: "domain";
    },
    {
        readonly key: "documentImport";
        readonly create: () => import("../modules/document-import/EndgeDocumentImport_Module").EndgeDocumentImport_Module;
        readonly after: readonly [
            "domain",
            "domainRepository",
            "source",
            "types"
        ];
    },
    {
        readonly key: "program";
        readonly create: () => EndgeProgram_Module;
        readonly after: "domain";
    },
    {
        readonly key: "implementations";
        readonly create: () => import("../modules/implementations/EndgeImplementations_Module").EndgeImplementations_Module;
        readonly after: "context";
    },
    {
        readonly key: "actions";
        readonly create: ({ getModule }: import("@typedworks/federation").EndgeModuleFactoryContext) => import("../modules/actions/EndgeActions_Module").EndgeActions_Module;
        readonly after: readonly [
            "domain",
            "implementations"
        ];
    },
    {
        readonly key: "computations";
        readonly create: ({ getModule }: import("@typedworks/federation").EndgeModuleFactoryContext) => import("../modules/computations/EndgeComputations_Module").EndgeComputations_Module;
        readonly after: readonly [
            "domain",
            "program",
            "implementations"
        ];
    },
    {
        readonly key: "converters";
        readonly create: ({ getModule }: import("@typedworks/federation").EndgeModuleFactoryContext) => import("../modules/converters/EndgeConverters_Module").EndgeConverters_Module;
        readonly after: readonly [
            "domain",
            "implementations"
        ];
    },
    {
        readonly key: "compiler";
        readonly create: () => import("../modules/compiler/EndgeCompiler_Module").EndgeCompiler_Module;
        readonly after: readonly [
            "domain",
            "types",
            "configuration",
            "diagnostics",
            "source",
            "program",
            "mock",
            "actions",
            "computations",
            "converters"
        ];
    },
    {
        readonly key: "auth";
        readonly create: () => import("../modules/auth/EndgeAuth_Module").EndgeAuth_Module;
        readonly after: readonly [
            "workspace",
            "domain",
            "context"
        ];
    },
    {
        readonly key: "vocabs";
        readonly create: () => import("../modules/EndgeVocabs_Module").EndgeVocabs_Module;
        readonly after: readonly [
            "domain",
            "auth"
        ];
    },
    {
        readonly key: "i18n";
        readonly create: () => import("../modules/i18n/EndgeI18n_Module").EndgeI18n_Module;
        readonly after: readonly [
            "domain",
            "configuration"
        ];
    },
    {
        readonly key: "events";
        readonly create: () => import("../modules/events/EndgeEvents_Module").EndgeEvents_Module;
    },
    {
        readonly key: "runtime";
        readonly create: () => import("../modules/runtime/EndgeRuntime_Module").EndgeRuntime_Module;
        readonly after: readonly [
            "compiler",
            "workspace",
            "context"
        ];
    },
    {
        readonly key: "inspection";
        readonly create: ({ getModule }: import("@typedworks/federation").EndgeModuleFactoryContext) => import("../modules/inspection/EndgeInspection_Module").EndgeInspection_Module;
        readonly after: readonly [
            "runtime",
            "program",
            "events",
            "context"
        ];
    },
    {
        readonly key: "updates";
        readonly create: () => import("../modules/updates/EndgeUpdates_Module").EndgeUpdates_Module;
        readonly after: "runtime";
    },
    {
        readonly key: "ui";
        readonly create: () => import("../modules/ui/EndgeUI_Module").EndgeUI_Module;
        readonly after: readonly [
            "configuration",
            "context"
        ];
    },
    {
        readonly key: "uiRegistry";
        readonly create: () => import("../modules/ui/EndgeUIRegistry_Module").EndgeUIRegistry_Module;
        readonly after: "ui";
    },
    {
        readonly key: "bridge";
        readonly create: () => import("../modules/bridge/EndgeBridge_Module").EndgeBridge_Module;
        readonly after: readonly [
            "diagnostics",
            "runtime",
            "domain",
            "inspection"
        ];
    },
    {
        readonly key: "styles";
        readonly create: () => import("../modules/styles/EndgeStyles_Module").EndgeStyles_Module;
        readonly after: readonly [
            "ui",
            "domain",
            "program",
            "compiler"
        ];
    }
], readonly [
], EndgeBootContext & import("@typedworks/federation").EndgeFederationContext>;
declare class EndgeCore extends EndgeCore_base {
    static get program(): EndgeProgram_Module;
    static buildSavedDelivery(selection: DeliveryFacetSelection, signal?: AbortSignal): Promise<{
        snapshot: EndgeLiveDomainSnapshot | null;
        bundles: {
            context: {
                configuration: {
                    defaultRenderers: Partial<Record<"Text" | "DateTime" | "Number" | "Icon" | "Badge" | "Dot" | "Box" | "Flex" | "Grid" | "Divider" | "Input" | "Textarea" | "Checkbox" | "Select" | "Tooltip" | "Table" | "TimelineChart" | "TimelineGroup", import("../../../main").WorkspaceRendererReference>> | undefined;
                    userStateDriver?: import("../../../main").EndgeWorkspaceStateDriver;
                    vars: import("../../../main").EndgeVariableDefinition[];
                    locales: import("../../../main").EndgeLocaleDefinition[];
                    defaultLocale: string;
                    fallbackLocale: string;
                    themes: import("../../../main").EndgeThemeDefinition[];
                    defaultTheme: string;
                    timezones: import("../../../main").EndgeTimezoneDefinition[];
                    defaultTimezone: string;
                    defaultAuthProfileIdentity: string | null;
                    sfcAdapterIds: string[];
                    defaultSfcAdapterId: string;
                    timelinePresets?: import("../../../main").WorkspaceTimelinePresetReference[];
                    defaultTimelinePreset?: string;
                    sfcEditing: import("../../../main").EndgeSFCEditingConfiguration;
                    tooltips: import("../../../main").EndgeTooltipConfiguration;
                    diagnostics: import("@/features/core/modules/diagnostics/domain/types/diagnostics.types").EndgeDiagnosticsConfiguration;
                    values: import("../../../main").EndgeConfigurationValues;
                };
                workspace: string;
                user: null;
                locale: string;
                theme: string;
                timezone: string;
                facets: Readonly<Record<string, string>>;
            };
            runtimeDocuments: Partial<Record<"converters" | "mocks" | "authProfiles" | "i18nBundles", Record<string, unknown>[]>>;
            executionGraphVersion?: 1;
            exportScope?: "startup-composition";
            version: 1;
            programId: string;
            compilerVersion: string;
            createdAt: string;
            requirements: import("../../../main").ProgramRequirements;
            catalog: import("../../../main").CompiledProgramCatalog;
            artifacts: Record<import("../../../main").ProgramArtifactKey, import("../../../main").PortableProgramArtifact>;
        }[];
    }>;
    static bootDelivery(input: unknown, facets: Readonly<Record<string, string>>, host: EndgeBootContext): Promise<void>;
    static get mode(): EndgeBootMode;
    static buildSavedProgram(signal?: AbortSignal): Promise<EndgeLiveDomainSnapshot | null>;
    static installDebuggerBundle(input: unknown): void;
    static replaceDebuggerSnapshot(snapshot: DiagnosticsSnapshot): void;
    static assertWritable(): void;
}
export interface EndgeExtensions {
}
export declare const Endge: typeof EndgeCore & Readonly<EndgeExtensions>;
export {};
```

## src/features/core/kernel/errors/EndgeDebuggerReadOnlyError.ts

Исходный модуль: [src/features/core/kernel/errors/EndgeDebuggerReadOnlyError.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/errors/EndgeDebuggerReadOnlyError.ts)

```ts
export declare class EndgeDebuggerReadOnlyError extends Error {
    readonly code = "debugger_read_only";
    constructor();
}
```

## src/features/core/kernel/services/EndgeBundleCodec_Service.ts

Исходный модуль: [src/features/core/kernel/services/EndgeBundleCodec_Service.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/services/EndgeBundleCodec_Service.ts)

```ts
import type { EndgeBundle, EndgeBundleFileFormat } from '../types/endge-bundle.types';
export declare const ENDGE_BUNDLE_MAX_BYTES: number;
export declare function readEndgeBundle(input: unknown): EndgeBundle;
export declare class EndgeBundleCodec_Service {
    constructor(options?: {
        maxDecodedBytes?: number;
    });
    encode(input: EndgeBundle, format?: EndgeBundleFileFormat, signal?: AbortSignal): Promise<Uint8Array>;
    decode(bytes: Uint8Array, signal?: AbortSignal): Promise<EndgeBundle>;
}
```

## src/features/core/kernel/tools/bundle-delivery.ts

Исходный модуль: [src/features/core/kernel/tools/bundle-delivery.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/tools/bundle-delivery.ts)

```ts
import type { BundleDelivery } from '../types/endge-bundle.types';
import type { EndgeLiveSharedModule } from '@/features/core/modules/domain/shared-modules/shared-modules';
import type { ExecutionBundle } from '@/features/core/modules/program/domain/types/execution-bundle.types';
import type { ModuleReference } from '@/features/core/modules/runtime/module/module-reference';
export declare function selectDeliveryRenderers(bundle: ExecutionBundle): ExecutionBundle['context']['configuration']['defaultRenderers'];
export declare function collectDeliveryModules(bundle: ExecutionBundle): ModuleReference[];
export declare function readBundleDelivery(bundle: ExecutionBundle, input: unknown): BundleDelivery;
export declare function deliverySharedModules(delivery: BundleDelivery | undefined): EndgeLiveSharedModule[];
export declare function selectDeliveryProgram(bundle: ExecutionBundle, delivery: BundleDelivery, facets: Readonly<Record<string, string>>): ExecutionBundle;
export interface DeliverySharedResourceUse {
    reference: string;
    reason: string;
}
export declare function collectDeliverySharedResources(bundle: ExecutionBundle): DeliverySharedResourceUse[];
export declare function assembleSharedDelivery(variants: readonly ExecutionBundle[], registry: {
    resource: (reference: string) => {
        module: EndgeLiveSharedModule;
        resource: EndgeLiveSharedModule['resources'][number];
    } | undefined;
}, readArtifactFile: (module: string, artifact: {
    id: string;
    sha256: string;
}, file: 'module.js' | 'module.css') => Promise<string>): Promise<Pick<BundleDelivery, 'sharedResources' | 'sharedArtifacts' | 'report'>>;
```

## src/features/core/kernel/tools/read-only-document.ts

Исходный модуль: [src/features/core/kernel/tools/read-only-document.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/tools/read-only-document.ts)

```ts
export declare function readOnlyDocument<T extends object>(value: T, mutableRootKeys?: readonly string[]): T;
```

## src/features/core/kernel/types/bootstrap.types.ts

Исходный модуль: [src/features/core/kernel/types/bootstrap.types.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/types/bootstrap.types.ts)

```ts
import type { EndgeAuthBootOptions } from '@/features/core/modules/auth/domain/types/auth-profile.types';
import type { EndgeBridgeBootOptions } from '@/features/core/modules/bridge/domain/bridge.type';
import type { EndgeCommandsBootOptions } from '@/features/core/modules/commands/types/command-executor.type';
import type { EndgeWorkspaceStateOptions } from '@/features/core/modules/context/domain/workspace-state.types';
import type { EndgeDomainBundle } from '@/features/core/modules/domain/types/document/domain-export.type';
import type { EndgeDomainProvider } from '@/features/core/modules/domain/types/document/domain-provider.type';
import type { ExecutionBundle } from '@/features/core/modules/program/domain/types/execution-bundle.types';
import type { EndgeExecutionContext } from '@/features/core/modules/runtime/domain/execution-context.types';
import type { ModuleArtifactLoader } from '@/features/core/modules/runtime/module/module-artifact';
import type { EndgeFederationContext } from '@/features/federation/types/federation.types';
export type EndgeDataProvider = 'default' | 'bundle' | 'plain';
export interface EndgeLoadScope {
    workspaceIdentity?: string;
}
export interface EndgeUIBootOptions {
    defaultLocale?: string;
    defaultTheme?: string;
    adapterFallbackIds?: readonly string[];
}
export type EndgeBootMode = 'application' | 'debugger';
export interface EndgeBootContext extends EndgeFederationContext {
    appId?: string;
    workspaceState?: EndgeWorkspaceStateOptions;
    mode?: EndgeBootMode;
    moduleLoader?: ModuleArtifactLoader;
    sharedModules?: import('@/features/core/modules/domain/shared-modules/shared-modules').EndgeLiveSharedModule[];
    deliveryProgram?: ExecutionBundle;
    dataProvider?: EndgeDataProvider;
    scope: EndgeLoadScope;
    context?: Partial<EndgeExecutionContext>;
    vars: Record<string, unknown>;
    ui?: EndgeUIBootOptions;
    auth?: EndgeAuthBootOptions;
    bridge?: EndgeBridgeBootOptions;
    commands?: EndgeCommandsBootOptions;
    plainSource?: unknown;
    domainProvider?: EndgeDomainProvider;
    bundleSource?: EndgeDomainBundle;
    signal?: AbortSignal;
}
```

## src/features/core/kernel/types/endge-bundle.types.ts

Исходный модуль: [src/features/core/kernel/types/endge-bundle.types.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/features/core/kernel/types/endge-bundle.types.ts)

```ts
import type { InspectionRecording } from '@/features/core/modules/inspection/types/inspection.types';
import type { ExecutionBundle } from '@/features/core/modules/program/domain/types/execution-bundle.types';
import type { ModuleManifest } from '@/features/core/modules/runtime/module/module-artifact';
import type { TimelinePresetDefinition } from '@/features/core/modules/runtime/module/timeline-preset-definition';
export type DeliveryFacetSelection = Readonly<Record<string, {
    mode: 'one';
    identity: string;
} | {
    mode: 'all';
}>>;
export interface DeliveryModule {
    manifest: ModuleManifest;
    js?: string;
    timelinePresets?: TimelinePresetDefinition[];
    css?: string;
}
export interface DeliverySharedResource {
    reference: string;
    kind: 'renderer' | 'timeline-preset';
    contract: string;
    label: string;
    entrypoint?: string;
    definition?: Record<string, unknown>;
    artifact?: string;
}
export interface DeliverySharedArtifact {
    sha256: string;
    js: string;
    css?: string;
}
export interface DeliveryReportEntry {
    item: string;
    kind: 'module' | 'resource' | 'artifact';
    reason: string;
}
export interface BundleDelivery {
    variants: ExecutionBundle[];
    modules?: DeliveryModule[];
    sharedResources?: DeliverySharedResource[];
    sharedArtifacts?: DeliverySharedArtifact[];
    report?: DeliveryReportEntry[];
}
export interface EndgeBundle {
    format: 'endge-bundle';
    version: 1 | 2;
    bundle?: ExecutionBundle;
    inspection?: InspectionRecording;
    delivery?: BundleDelivery;
}
export type EndgeBundleFileFormat = 'gzip' | 'json';
export type BundleJsonValue = null | boolean | number | string | BundleJsonValue[] | {
    [key: string]: BundleJsonValue;
};
```

## src/main.ts

Исходный модуль: [src/main.ts](https://github.com/endge-lab/core/blob/659e15e7a827288d988e0b3eb874096674e2cd06/src/main.ts)

```ts
export * from '@/features/federation/EndgeFederation';
export * from '@/features/federation/EndgeModule';
export * from '@/features/federation/services/EndgeModuleController';
export * from '@/features/federation/services/EndgeSlotRegistry';
export * from '@/features/federation/types/endge-modules.types';
export * from '@/features/federation/constants/federation.constants';
export * from '@/features/federation/types/federation.types';
export * from '@/features/core/kernel/endge';
export * from '@/features/core/kernel/types/endge-bundle.types';
export { assembleSharedDelivery, collectDeliveryModules, collectDeliverySharedResources, deliverySharedModules, selectDeliveryProgram } from '@/features/core/kernel/tools/bundle-delivery';
export type { DeliverySharedResourceUse } from '@/features/core/kernel/tools/bundle-delivery';
export * from '@/features/core/kernel/services/EndgeBundleCodec_Service';
export * from '@/features/core/modules/program/domain/types/execution-bundle.types';
export { restoreProgramArtifactSource } from '@/features/core/modules/program/tools/restore-program-source';
export * from '@/features/core/modules/inspection/EndgeInspection_Module';
export * from '@/features/core/modules/inspection/types/inspection.types';
export * from '@/features/core/modules/commands/EndgeCommands_Module';
export * from '@/features/core/modules/bridge/EndgeBridge_Module';
export * from '@/features/core/modules/bridge/domain/bridge.type';
export * from '@/features/core/modules/bridge/domain/bridge-sync.type';
export { parseBridgeAllowedServers } from '@/features/core/modules/bridge/config/bridge.config';
export * from '@/features/core/modules/domain/EndgeDomain_Module';
export * from '@/features/core/modules/document-import/EndgeDocumentImport_Module';
export { EndgeDomainRepository_Module, EndgeDomainRepositoryReadOnlyError } from '@/features/core/modules/domain-repository/EndgeDomainRepository_Module';
export * from '@/features/core/modules/EndgeTypes_Module';
export * from '@/features/core/modules/domain/resolved/resolved-entity-index';
export * from '@/features/core/modules/implementations/EndgeImplementations_Module';
export * from '@/features/core/modules/program/EndgeProgram_Module';
export * from '@/features/core/modules/compiler/EndgeCompiler_Module';
export * from '@/features/core/modules/source/EndgeSource_Module';
export * from '@/features/core/modules/mock/EndgeMock_Module';
export * from '@/features/core/modules/runtime/execution/endge-composition';
export * from '@/features/core/modules/runtime/execution/endge-simulation';
export * from '@/features/core/modules/runtime/domain/simulation-runtime.types';
export * from '@/features/core/modules/runtime/execution/endge-data-view';
export * from '@/features/core/modules/runtime/execution/endge-response-output';
export * from '@/features/core/modules/runtime/execution/endge-query';
export * from '@/features/core/modules/computations/EndgeComputations_Module';
export * from '@/features/core/modules/computations/model/ComputationResource';
export * from '@/features/core/modules/computations/model/ComputationResourceRegistry';
export * from '@/features/core/modules/computations/services/ComputationGraphExecutor';
export * from '@/features/core/modules/converters/EndgeConverters_Module';
export * from '@/features/core/modules/runtime/operation/operation-history';
export * from '@/features/core/modules/runtime/operation/EndgeOperations_Module';
export * from '@/features/core/modules/runtime/EndgeRuntime_Module';
export * from '@/features/core/modules/runtime/module/module-artifact';
export * from '@/features/core/modules/domain/component/timeline-appearance';
export * from '@/features/core/modules/domain/component/timeline-grouping';
export * from '@/features/core/modules/runtime/module/timeline-marker-settings';
export * from '@/features/core/modules/runtime/module/timeline-sort-settings';
export * from '@/features/core/modules/runtime/module/timeline-preset-definition';
export * from '@/features/core/modules/runtime/module/module-reference';
export * from '@/features/core/modules/runtime/module/shared-resource-runtime';
export * from '@/features/core/modules/domain/shared-modules/shared-modules';
export * from '@/features/core/modules/source/services/source-reference-rules';
export * from '@/features/core/modules/auth/EndgeAuth_Module';
export * from '@/features/core/modules/auth/domain/AuthInteractionRequiredError';
export * from '@/features/core/modules/auth/adapters/OidcBrowserSession_Adapter';
export { createOidcRedirectInitializer } from '@/features/core/modules/auth/services/create-oidc-redirect-initializer';
export * from '@/features/core/modules/i18n/EndgeI18n_Module';
export * from '@/features/core/modules/workspace/EndgeWorkspace_Module';
export * from '@/features/core/modules/context/endge-vars';
export * from '@/features/core/modules/diagnostics/EndgeDiagnostics_Module';
export * from '@/features/core/modules/diagnostics/EndgeDiagnosticsSnapshots_Module';
export * from '@/features/core/modules/diagnostics/EndgeProblems_Module';
export * from '@/features/core/modules/diagnostics/EndgeTelemetry_Module';
export * from '@/features/core/modules/diagnostics/adapters/BrowserDiagnosticsSnapshot_Adapter';
export * from '@/features/core/modules/context/EndgeContext_Module';
export * from '@/features/core/modules/configuration/EndgeConfiguration_Module';
export * from '@/features/core/modules/configuration/EndgeConfigurationSchema_Module';
export * from '@/features/core/modules/actions/EndgeActions_Module';
export * from '@/features/core/modules/ui/EndgeUI_Module';
export * from '@/features/core/modules/ui/EndgeUIRegistry_Module';
export * from '@/features/core/modules/styles/EndgeStyles_Module';
export * from '@/features/core/modules/diagnostics/domain/entities/DiagnosticsRecordStore';
export * from '@/features/core/modules/diagnostics/domain/entities/DiagnosticsSpan';
export * from '@/features/core/modules/auth/domain/types/auth-profile.types';
export * from '@/features/core/modules/auth/services/auth-context';
export * from '@/features/core/modules/auth/services/auth-facet-claims';
export * from '@/features/core/modules/domain/types/component/component-core.types';
export * from '@/features/core/modules/domain/types/component/component.types';
export * from '@/features/core/modules/domain/types/component/sfc/source.types';
export * from '@/features/core/modules/domain/types/component/sfc/table-visibility.types';
export * from '@/features/core/modules/domain/types/component/sfc/table-events.types';
export * from '@/features/core/modules/domain/types/component/sfc/intrinsic-events.types';
export * from '@/features/core/modules/domain/types/component/sfc/timeline-runtime.types';
export * from '@/features/core/modules/domain/types/component/sfc/tag-input-contract.types';
export * from '@/features/core/modules/domain/types/component/sfc/tag-attribute-contract.types';
export * from '@/features/core/modules/domain/types/component/sfc/location.types';
export * from '@/features/core/modules/domain/types/component/sfc/ast.types';
export * from '@/features/core/modules/domain/types/component/sfc/ir.types';
export * from '@/features/core/modules/domain/types/component/sfc/dependencies.types';
export * from '@/features/core/modules/domain/types/component/sfc/ports.types';
export * from '@/features/core/modules/domain/types/component/sfc/ports-source.types';
export * from '@/features/core/modules/domain/types/component/sfc/props-visual.types';
export * from '@/features/core/modules/domain/types/component/sfc/metadata-visual.types';
export * from '@/features/core/modules/domain/types/document/document-metadata.types';
export * from '@/features/core/modules/domain/types/component/sfc/visual-projection.types';
export * from '@/features/core/modules/configuration/domain/types/configuration.type';
export * from '@/features/core/modules/domain/types/computation/computation.types';
export * from '@/features/core/modules/diagnostics/domain/types/diagnostics-adapter.type';
export * from '@/features/core/modules/diagnostics/domain/types/diagnostics-snapshot-runtime-adapter.type';
export * from '@/features/core/modules/diagnostics/domain/types/diagnostics.types';
export * from '@/features/core/modules/domain/types/document/document-identity.types';
export * from '@/features/core/modules/domain/types/document/document.types';
export * from '@/features/core/modules/domain/types/document/document-create.type';
export * from '@/features/core/modules/domain/types/document/document-draft.type';
export * from '@/features/core/modules/domain/types/document/document-move.type';
export * from '@/features/core/modules/domain/types/document/domain-export.type';
export * from '@/features/core/modules/domain/types/document/domain-provider.type';
export * from '@/features/core/modules/domain/types/document/domain-snapshot.type';
export * from '@/features/core/modules/domain-repository/services/resolve-endge-domain-load-options';
export * from '@/features/core/modules/domain/types/document/entity-management.type';
export * from '@/features/core/modules/document-import/domain/types/document-import.type';
export * from '@/features/core/modules/domain/types/document/filter.types';
export * from '@/features/core/modules/domain/types/document/navigation.types';
export * from '@/features/core/modules/domain/types/document/query.types';
export * from '@/features/core/modules/workspace/domain/workspace.types';
export * from '@/features/core/kernel/types/bootstrap.types';
export * from '@/features/core/modules/events/domain/events.types';
export * from '@/features/core/modules/commands/domain/commands.types';
export { createContextCommandExecutor } from '@/features/core/modules/commands/config/commands.config';
export type { EndgeContextCommandTarget } from '@/features/core/modules/commands/types/context-command-target.type';
export type { EndgeCommandExecutor, EndgeCommandsBootOptions, EndgeRemoteCommandTransport } from '@/features/core/modules/commands/types/command-executor.type';
export * from '@/features/core/modules/mock/domain/types/mock-data.type';
export * from '@/features/core/modules/program/domain/types/program.types';
export * from '@/features/core/modules/program/domain/types/action-program.types';
export * from '@/features/core/modules/program/domain/types/program-metadata.types';
export * from '@/features/core/modules/actions/domain/action.types';
export * from '@/features/core/modules/runtime/domain/vocab-cache.types';
export * from '@/features/core/modules/implementations/domain/implementation.types';
export * from '@/features/core/modules/source/domain/types/action-source.types';
export * from '@/features/core/modules/context/domain/context-persistence.types';
export * from '@/features/core/modules/context/domain/context-events.types';
export * from '@/features/core/modules/context/domain/context-state.types';
export * from '@/features/core/modules/context/domain/context-options';
export * from '@/features/core/modules/runtime/domain/execution-context.types';
export * from '@/features/core/modules/runtime/domain/graphql-query-error';
export { GraphQLSseHttpError } from '@/features/core/modules/runtime/services/transports/BrowserGraphQLSseStreamTransportFactory';
export * from '@/features/core/modules/runtime/domain/query-cache.types';
export * from '@/features/core/modules/runtime/domain/query-execution.types';
export * from '@/features/core/modules/runtime/domain/runtime-entity-map.types';
export * from '@/features/core/modules/runtime/domain/runtime-host.types';
export * from '@/features/core/modules/runtime/domain/runtime-execute.type';
export * from '@/features/core/modules/runtime/domain/runtime-registry.types';
export * from '@/features/core/modules/runtime/domain/runtime-resource.types';
export * from '@/features/core/modules/runtime/domain/runtime-scope.types';
export * from '@/features/core/modules/runtime/domain/sfc-render-inspection.type';
export * from '@/features/core/modules/runtime/domain/runtime-strategy.types';
export * from '@/features/core/modules/runtime/domain/runtime.types';
export * from '@/features/core/modules/runtime/domain/runtime-inspection.types';
export * from '@/features/core/modules/runtime/domain/runtime-render-inspection.types';
export * from '@/features/core/modules/runtime/domain/component-sfc-render-port.types';
export { runtimeInspectionMetaKey } from '@/features/core/modules/runtime/tools/runtime-render-inspection';
export * from '@/features/core/modules/runtime/domain/table-binding.types';
export * from '@/features/core/modules/runtime/domain/table.types';
export * from '@/features/core/modules/source/domain/types/composition-source.types';
export * from '@/features/core/modules/source/domain/types/data-view-source.types';
export * from '@/features/core/modules/source/domain/types/filter-source.types';
export * from '@/features/core/modules/source/domain/types/query-source.types';
export * from '@/features/core/modules/source/domain/types/response-output.types';
export * from '@/features/core/modules/source/domain/types/vocab-source.types';
export * from '@/features/core/modules/source/domain/types/source-engine.types';
export * from '@/features/core/modules/source/domain/types/source-expression.types';
export * from '@/features/core/modules/source/domain/types/store-source.types';
export * from '@/features/core/modules/source/domain/types/stream-source.types';
export * from '@/features/core/modules/source/domain/types/simulation-source.types';
export * from '@/features/core/modules/source/domain/types/update-source.types';
export * from '@/features/core/modules/source/domain/types/type-source.types';
export * from '@/features/core/modules/source/domain/types/configuration-source.types';
export * from '@/features/core/modules/styles/domain/types/style.types';
export * from '@/features/core/modules/ui/domain/types/context-menu.types';
export * from '@/features/core/modules/source/domain/types/filter-view.type';
export * from '@/features/core/modules/ui/domain/types/jsx.types';
export * from '@/features/core/modules/ui/domain/types/ui-composition.types';
export * from '@/features/core/modules/ui/domain/types/ui-render-adapter.type';
export * from '@/features/core/modules/ui/domain/types/tooltip-markdown.types';
export * from '@/features/core/modules/ui/domain/types/ui.types';
export * from '@/features/core/modules/ui/domain/types/endge-ui-json.types';
export * from '@/features/core/modules/ui/adapters/json/endge-ui-json-adapter';
export * from '@/features/core/modules/ui/adapters/json/endge-ui-json-patch';
export * from '@/features/core/modules/ui/adapters/json/endge-ui-json.schema';
export * from '@/features/core/modules/i18n/domain/i18n.types';
export * from '@/features/core/modules/domain/entities/RAction';
export * from '@/features/core/modules/domain/entities/RComponent';
export * from '@/features/core/modules/domain/entities/RComponentBase';
export * from '@/features/core/modules/domain/entities/RComponentCore';
export * from '@/features/core/modules/domain/entities/RComponentSFC';
export * from '@/features/core/modules/domain/entities/RQuery';
export * from '@/features/core/modules/domain/entities/RDataView';
export * from '@/features/core/modules/domain/entities/RComposition';
export * from '@/features/core/modules/domain/entities/RStore';
export * from '@/features/core/modules/domain/entities/RStream';
export * from '@/features/core/modules/domain/entities/RSimulation';
export * from '@/features/core/modules/domain/entities/RUpdate';
export * from '@/features/core/modules/domain/entities/RMock';
export * from '@/features/core/modules/domain/entities/RType';
export * from '@/features/core/modules/domain/entities/RComponentDSL';
export * from '@/features/core/modules/domain/entities/RComponentTable';
export * from '@/features/core/modules/domain/entities/RComponentTableColumn';
export * from '@/features/core/modules/domain/entities/RConverter';
export * from '@/features/core/modules/domain/entities/RComputation';
export * from '@/features/core/modules/domain/entities/RIntegration';
export * from '@/features/core/modules/domain/entities/RFacet';
export * from '@/features/core/modules/domain/entities/RFacetDocument';
export * from '@/features/core/modules/domain/entities/RPolicy';
export * from '@/features/core/modules/domain/entities/RStyle';
export * from '@/features/core/modules/domain/entities/RConfiguration';
export * from '@/features/core/modules/domain/entities/RVocabs';
export * from '@/features/core/modules/domain/entities/RAuthProfile';
export * from '@/features/core/modules/domain/entities/RI18nBundle';
export * from '@/features/core/modules/domain/entities/RWorkspace';
export * from '@/features/core/modules/domain/entities/REntity';
export * from '@/features/core/modules/runtime/RuntimeBindingScope';
export * from '@/features/core/modules/runtime/RuntimeActionRegistry';
export * from '@/features/core/modules/runtime/hosts/FilterViewRuntimeHost';
export * from '@/features/core/modules/domain/entities/RField';
export * from '@/features/core/modules/domain/entities/RFilter';
export * from '@/features/core/modules/domain/entities/RFolder';
export * from '@/features/core/modules/domain/entities/RVersion';
export * from '@/features/core/modules/domain/entities/RPageTemplate';
export * from '@/features/core/modules/domain/entities/RPage';
export * from '@/features/core/modules/domain/entities/RNavigation';
export * from '@/features/core/modules/updates/tools/ScheduleUpdate-sse-generator';
export * from '@/features/core/modules/domain/component/component-sfc-edit-trigger';
export * from '@/features/core/modules/diagnostics/config/diagnostics.config';
export * from '@/features/core/modules/diagnostics/domain/diagnostics-shortcuts';
export * from '@/features/core/modules/diagnostics/adapters/ConsoleDiagnosticsAdapter';
export * from '@/features/core/modules/diagnostics/adapters/DiagnosticsAdapterRegistry';
export * from '@/features/core/modules/diagnostics/adapters/SentryDiagnosticsAdapter';
export * from '@/features/core/modules/diagnostics/adapters/SentryDiagnosticsAdapter.types';
export * from '@/features/core/kernel/config/kernel.config';
export * from '@/features/core/modules/ui/ui-composition.config';
export * from '@/features/core/modules/configuration/domain/tooltip.config';
export { default as Config } from '@/features/core/kernel/config/kernel.config';
export * from '@/features/core/modules/context/domain/workspace-state.types';
export * from '@/features/core/modules/context/persistence/BackendWorkspaceStateTransport';
export * from '@/features/core/modules/context/persistence/EndgeStorageAdapterRegistry';
export * from '@/features/core/modules/context/persistence/RuntimeStateController';
export * from '@/features/core/modules/context/persistence/adapters/DisabledContextAdapter';
export * from '@/features/core/modules/context/persistence/adapters/LocalStorageContextAdapter';
export * from '@/features/core/modules/converters/tools/date/string-to-date';
export * from '@/features/core/modules/converters/tools/date/weekdays-range';
export * from '@/features/core/modules/domain/documents/domain-document-descriptors';
export * from '@/features/core/modules/source/services/document-metadata';
export * from '@/features/core/modules/domain/documents/service-document-serializer';
export * from '@/features/core/modules/configuration/domain/endge-configuration';
export * from '@/features/core/modules/configuration/domain/configuration-value';
export * from '@/features/core/modules/source/services/compilers/configuration-source-compile';
export * from '@/features/core/modules/ui/tooltip/endge-tooltip-markdown';
export * from '@/features/core/modules/i18n/services/composition-i18n-catalog-projection';
export * from '@/features/core/modules/runtime/RuntimeHostBase';
export * from '@/features/core/modules/runtime/RuntimeHostRegistry';
export * from '@/features/core/modules/runtime/RuntimeAppScope';
export * from '@/features/core/modules/runtime/RuntimeScope';
export * from '@/features/core/modules/runtime/EndgeRuntimeScopes_Module';
export * from '@/features/core/modules/runtime/RuntimeResourceBag';
export * from '@/features/core/modules/runtime/RuntimeHostFactory';
export * from '@/features/core/modules/runtime/hosts/SimulationRuntimeHost';
export * from '@/features/core/modules/runtime/hosts/PageRuntimeHost';
export * from '@/features/core/modules/runtime/hosts/ComponentSFCRuntimeHost';
export * from '@/features/core/modules/runtime/ComponentSFCEventBoundary';
export * from '@/features/core/modules/runtime/hosts/QueryRuntimeHost';
export * from '@/features/core/modules/runtime/hosts/FilterRuntimeHost';
export * from '@/features/core/modules/runtime/hosts/CompositionRuntimeHost';
export * from '@/features/core/modules/runtime/hosts/StoreRuntimeHost';
export * from '@/features/core/modules/runtime/hosts/ActionRuntimeHost';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-compile';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-attributes';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-expression';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-parse';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-script';
export * from '@/features/core/modules/domain/component/sfc/component-sfc-source-parts';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-style';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-table-menu';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-table-pin';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-table-sort';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-table-visibility';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-template';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-ports';
export * from '@/features/core/modules/compiler/services/component-sfc/component-sfc-forward';
export * from '@/features/core/modules/compiler/services/computation/computation-compile';
export * from '@/features/core/modules/styles/services/endgecss-compile';
export * from '@/features/core/modules/styles/services/endgecss-match';
export * from '@/features/core/modules/source/services/source-expression-evaluate';
export { compositionCompletionTypes, storeCompletionType } from '@/features/core/modules/source/services/program-completion-types';
export { computedCompletionType, readCompletionType, sampleCompletionType } from '@/features/core/modules/source/services/source-completion-types';
export * from '@/features/core/modules/source/services/filter-source-patch';
export * from '@/features/core/modules/source/services/vocab-source-patch';
export * from '@/features/core/modules/runtime/services/query-cache/QueryResponseCacheService';
export * from '@/features/core/modules/runtime/services/vocab/VocabSnapshotStore';
export * from '@/features/core/modules/source/services/compilers/vocab-source-compile';
export * from '@/features/core/modules/source/services/type-source-serialize';
export * from '@/features/core/modules/source/services/graphql-schema';
export * from '@/features/core/modules/source/services/graphql-fragments';
export * from '@/features/core/modules/source/domain/types/graphql-fragments.types';
export * from '@/features/core/modules/source/services/configuration-source-patch';
export * from '@/features/core/modules/source/services/typescript-type-source';
export * from '@/features/core/modules/source/services/component-sfc/component-sfc-visual-projection';
export * from '@/features/core/modules/source/services/component-sfc/component-sfc-table-source-patch';
export * from '@/features/core/modules/source/services/component-sfc/component-sfc-timeline-source-patch';
export * from '@/features/core/modules/source/services/component-sfc/component-sfc-ports-source-patch';
export * from '@/features/core/modules/source/services/component-sfc/component-sfc-props-source-patch';
export * from '@/features/core/modules/source/services/component-sfc/component-sfc-metadata-source-patch';
export * from '@/features/core/modules/runtime/services/RuntimeStrategyRegistry';
export * from '@/features/core/modules/runtime/services/SFCRenderInspectionSession';
export * from '@/features/core/modules/runtime/services/SFCRenderInspectionAttachment';
export * from '@/features/core/modules/actions/services/table-actions';
export * from '@/features/core/modules/runtime/services/strategies/ActionRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/ComponentSFCRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/PageRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/QueryRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/FilterRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/CompositionRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/StoreRuntimeStrategy';
export * from '@/features/core/modules/runtime/services/strategies/StreamRuntimeStrategy';
export * from '@/features/core/modules/runtime/hosts/StreamRuntimeHost';
export * from '@/features/core/modules/runtime/domain/stream-runtime.types';
export { EndgeDebuggerReadOnlyError } from '@/features/core/kernel/errors/EndgeDebuggerReadOnlyError';
export { readOnlyDocument } from './features/core/kernel/tools/read-only-document';
export { resolveRuntimeTranslation } from '@/features/core/modules/i18n/tools/resolve-runtime-translation';
export { resolveRuntimeVocabOptions } from '@/features/core/modules/runtime/tools/runtime-render-values';
export * from '@/features/core/modules/domain/types/component/sfc/expression-ir.types';
export * from '@/features/core/modules/runtime/services/component-sfc-expression-evaluate';
export * from '@/features/core/modules/runtime/domain/controllers/controller.types';
export * from '@/features/core/modules/runtime/domain/controllers/page-cache.types';
export * from '@/features/core/modules/runtime/hosts/ControllerRuntimeHost';
export * from '@/features/core/modules/runtime/EndgeControllers_Module';
export * from '@/features/core/modules/runtime/services/controllers/builtins/collection-window.definition';
export * from '@/features/core/modules/domain/component/timeline-tooltips';
export * from '@/features/core/modules/domain/component/timeline-task-recipe';
export * from '@/features/core/modules/domain/component/timeline-recipe-text-template';
export * from '@/features/core/modules/domain/component/timeline-recipe-style';
```
