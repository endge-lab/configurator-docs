# Endge Docs

Статическое приложение документации Endge, Configurator, Core/Federation и раздела Raph на VitePress. Публичные примеры абстрактны: они не описывают клиентов, конкретные внедрения или прикладные системы.

## Локальная разработка

```bash
pnpm install
pnpm dev
```

Dev server использует порт `5179`; при занятости VitePress может выбрать следующий.

## Сборка

```bash
pnpm build
pnpm preview
```

Build последовательно обновляет source-contract snapshots и справочник кодов ошибок при наличии исходников, выполняет typecheck, собирает VitePress, LLM files и Knowledge Bundle. Тесты этой командой не запускаются. Сайт находится в `docs/.vitepress/dist`, Knowledge Bundle — в `dist/knowledge` и, после HTML build, в `docs/.vitepress/dist/knowledge` для выдачи вместе с сайтом. Preview корректно отдаёт UTF-8 для Markdown и plain text.

## Timeline для MCP

`pnpm timeline:build` читает `pnpm-lock.yaml` соседнего Configurator. В отдельной рабочей копии путь задаётся явно командой `node scripts/build-timeline.mjs /path/to/configurator/pnpm-lock.yaml`. Выполните её до VitePress и генерации llms. В `pnpm build` этот шаг уже включён.

Храните каталог `docs/reference/contracts/timeline/` вместе с `snapshot.json`. Генератор сверяет версию, integrity npm-архива, собственный SHA-256 и содержимое страниц. Если они совпадают, сеть не нужна. В автономной сборке без Configurator проверяется сохранённый снимок. Для его обновления нужны Node, tar, lockfile с одной версией Timeline и доступ к npm. Код пакета не запускается. Примеры берутся из README, а экспортируемые имена и достижимые декларации из точек входа `package.json#exports`.

После обновления прочитайте в выдаче MCP `guides/timeline.md`, `agents/timeline.md` и `reference/contracts/timeline/index.md`. Сверьте пример с двумя задачами, событие `time.range` и очистку экземпляра. Проверьте переход от `TimelineChartHandle` к `TimelineRootApi` и от `links` к `TimelineAnchorInput`.

## Контракт публикации API snapshots

`docs/reference/contracts/`, `docs/raph/contracts/`, `docs/reference/language-catalog.md` и `docs/public/contracts-manifest.json` — **сохраняемые в Git generated references**. Их владелец — `scripts/build-contract-reference.mjs`; вручную менять declarations не следует. Это публикационный snapshot, нужный для самостоятельной сборки repository документации без монорепозитория.

```bash
pnpm contracts:build
```

Генератор читает package manifests и TypeScript source, извлекает явные package exports, доступные через фасад Core modules, декларации и унаследованные API собственных base classes. Runtime-код не исполняется; private members и комментарии реализации не публикуются. Debug wildcard patterns фиксируются отдельно от explicit export count. Общий каталог Source operations/arity извлекается из compiler AST. Это не typecheck packages и не доказательство runtime-поддержки каждого export.

По умолчанию исходники берутся из монорепозитория на три уровня выше repository документации. `ENDGE_SOURCE_ROOT` переопределяет его корень. В standalone checkout build с `--if-available` сохраняет опубликованные snapshots, если исходников packages нет. `ENDGE_CONTRACT_PACKAGES=core,ui-vue` ограничивает обновление выбранными package IDs и сохраняет snapshots/metadata остальных packages; для каждого исключённого package нужен существующий snapshot. Это полезно для узкой документационной волны без захвата соседнего source WIP. Без переменной обновляются все перечисленные packages. При обновлении контрактов включайте generated pages и manifest в тот же change; проверяйте diff и сборку. Удалённые compiler groups удаляются генератором.

Manifest содержит package versions, revision, hash source inputs, peer dependencies и import entrypoints. Revision относится к локальному source и может ещё отсутствовать в удалённом repository. Для dirty/unpublished source generator показывает относительные пути без ложной ссылки на `main`; точный публичный snapshot не заявляется. Проверенный immutable publication.sourceUrl используется только для совпадающего чистого source fingerprint. Repository-ссылки подписаны как навигация. Package versions, Source versions, compiler version и Workspace snapshot schema — независимые значения.

## Справочник кодов ошибок

`docs/agents/errors.md` — тоже **сохраняемая в Git generated page**. Её владелец — `scripts/build-error-reference.mjs`; источник — каталог `docs/error-codes.yaml` Service Backend.

```bash
pnpm errors:build
```

Каталог задаётся через `ENDGE_ERRORS_PATH`. Если путь не задан, страница не меняется, и сборка использует сохранённый snapshot. Группы кодов задаёт список `GROUPS` в скрипте; код без группы попадает в «Прочие коды» с предупреждением в консоли.

## Оценка workspace компиляцией

`scripts/grade-workspace.mjs` — dev-инструмент документации: проверяет, что workspace Endge действительно собирается, а не только сохранён. Backend хранит Source как текст, поэтому инструмент загружает snapshot в `@endge/core` тем же путём, что Configurator (`Endge.boot` с provider `service-backend`), компилирует весь Domain и печатает статус и диагностику каждого документа.

```bash
# Workspace с backend (AUTH_MODE=dev или токен в ENDGE_TOKEN), каждый документ фасета отдельно
node scripts/grade-workspace.mjs --backend http://127.0.0.1:8080 --workspace <identity> --each-facet --json report.json
# Сохранённый ответ GET /api/v1/domain
node scripts/grade-workspace.mjs --snapshot domain.json --facets tenant=tenant-a
# Тела ```json [POST /api/v1/…] страниц документации поверх пустого workspace
pnpm examples:check
```

Core разрешается из `--core <каталог>`, `ENDGE_CORE_DIR` или по умолчанию из `web/packages/@endge/@endge-core` монорепозитория (нужна его сборка `dist`). Версию стендов можно взять из npm: `npm i --prefix <каталог> @endge/core@<версия>` и `--core <каталог>`. Помимо diagnostics компилятора и Problems инструмент проверяет обязательные поля тела создания, лишние и недостающие props при вызове компонента и вложенной Composition, `config(...)` без значения, условия по несуществующим фасетам, висячие и неиспользуемые ссылки. Код выхода: `0` — чисто, `1` — есть ошибки, `2` — сбой инструмента. В `pnpm build` проверка не входит: ей нужен Core.

## LLM files

```bash
pnpm llms:build
```

В `docs/.vitepress/dist` формируются:

- `llms.txt` — оглавление по [llmstxt.org](https://llmstxt.org/): маршрут агента, разделы по важности, у каждой ссылки описание и оценка размера, `## Optional` для contracts, Raph, Federation/Core и AI Workbench;
- `llms-agent.txt` — ядро для типовой работы через API/MCP: страницы `AGENT_CORE_PAGES`, компактные коды ошибок и все HTTP-операции без схем. Сборка падает, если оценка больше 60 тыс. токенов (`AGENT_TOKEN_LIMIT`);
- `llms-full.txt` — весь публичный каталог и HTTP API одним файлом;
- `llms-full/<раздел>.txt` — раздел целиком; раздел больше 100 тыс. токенов (`PART_TOKEN_LIMIT`) публикуется оглавлением частей, например `llms-full/reference/<тип>.txt` (часть больше лимита делится по страницам);
- `llms-full/api.txt` — оглавление HTTP API, `llms-full/api/<группа>.txt` — операции группы OpenAPI со всеми используемыми схемами;
- `<страница>.md` — Markdown-версия каждой публичной страницы;
- `llms-manifest.json` — provenance и список llms-файлов с размером, оценкой токенов и назначением; `contracts-manifest.json` — versions contracts.

Оценка токенов — символы кириллицы / 2,5 + остальные символы / 3,5. Она намеренно завышена: на этой документации на 10–30% больше счёта `o200k_base`. Часть больше 100 тыс. токенов даёт предупреждение и `overPartLimit` в manifest.

Описание страницы — frontmatter `description` (одно предложение, до ~160 символов, без прямых кавычек: VitePress не экранирует его в `<meta>`). Без него описанием становится первый абзац текста (`scripts/documentation-pages.mjs`); одно и то же описание попадает в `<meta name="description">`, `llms.txt` и Markdown-версию. Каждая публичная HTML-страница ссылается на свою Markdown-версию через `<link rel="alternate" type="text/markdown">` и на `llms.txt` через `<link rel="help">` с учётом `--base`; в теме есть кнопки «Открыть как Markdown» и «Скопировать Markdown». В `vitepress dev` Markdown-версий нет: их создаёт `pnpm llms:build`.

Публичный каталог един для LLM, Knowledge и Markdown-версий: все Markdown pages, кроме `project`, скрытых и служебных каталогов (`EXCLUDED_ROOTS`). Navigation и это исключение не определяют доступность страниц самого VitePress: внутренние планы не следует публиковать в public tree.

HTTP API берётся из OpenAPI Service Backend: явный `ENDGE_OPENAPI_PATH`, затем `ENDGE_OPENAPI_URL` либо public `main`. Явно заданный отсутствующий файл считается ошибкой. Для воспроизводимой публикации задайте один закреплённый OpenAPI файл обеим выгрузкам. Workspace identity/display-name examples при рендеринге заменяются абстрактными; DTO, enum и constraints не меняются. `ENDGE_DOCS_URL` задаёт URL или относительный base path, например `/endge-docs`, `ENDGE_LLMS_OUTPUT` — отдельный output directory. LLM/Markdown exports учитывают этот base в ссылках, сохраняя буквальные пути внутри fenced code. Knowledge Bundle сохраняет логические пути документов для переносимости; адрес размещения задаёт его consumer.

## Knowledge Bundle

```bash
pnpm knowledge:build
```

`dist/knowledge` содержит `documents.jsonl`, `manifest.json` и `contracts-manifest.json`. Помимо всех публичных Markdown pages включается тот же полный HTTP API. `ENDGE_KNOWLEDGE_OUTPUT` меняет output directory.

Manifest фиксирует Docs version, documentation fingerprint, OpenAPI hash/origin, количество documents/chunks и checksum JSONL. Markdown includes и именованные regions разворачиваются в обеих выгрузках. Heading parser учитывает code fences, поэтому Markdown-заголовки внутри примеров не становятся отдельными разделами. Целевой размер chunk — 6000 символов; неделимый code block может быть больше, чтобы сохранить целый пример. Bundle не включает credentials и не является источником фактических Workspace documents.

## Маршрут агента и публикационные сведения

Короткий вход — `docs/agents/start.md`; он включается в начало `llms.txt` и
`llms-agent.txt` тем же `scripts/build-llms.mjs`, который создаёт Markdown.
Рецепт серверного paging — `docs/sfc-tables/server-paging.md`. Не правьте
сгенерированные llms-файлы отдельно от этих источников.

Перед поставкой Docs выполните `pnpm run publications:refresh`: скрипт читает
exact versions из `docs/public/contracts-manifest.json`, проверяет npm integrity
и для публичного GitHub проверяет package.json на npm gitHead. Результат хранится
в `publication`; обычная сборка не обращается к npm. Ошибка любой проверки не
перезаписывает manifest. Последующий `contracts:build` сохраняет публикационную
запись только при совпадении имени и версии package.

`revision` и `sourceDirty` описывают source checkout, `publication` — отдельный
проверенный npm-артефакт; равенство содержимого из совпадения версий не следует.
GitHub/GitLab CI SHA, локальный HEAD и dirty flag входят в llms manifest.
Проверяйте, что публикуется clean snapshot и что точные source refs доступны.

Для проверки рецепта компилятором (это не запуск runtime или HTTP-запросов):

```sh
node scripts/grade-workspace.mjs --markdown docs/sfc-tables/server-paging.md --core <каталог-с-установленным-Core> --quiet
```

Используйте опубликованный baseline Core из рецепта, затем выполните обычные
lint/typecheck/build. После поставки сверьте живые `llms.txt`, `llms-agent.txt`,
страницу рецепта и оба manifest с собранным результатом.

## Обезличивание публичной документации

Страницы, примеры, README, source comments и генерируемые выгрузки описывают
продукт Endge. Для условных сервисов используйте домены `example.com`,
`example.test` или `.example`; для локальной разработки — loopback.
Не включайте сведения о заказчиках, личные данные, внутренние хосты и IP,
имена рабочих каталогов владельца, реальные workspace snapshots, токены,
пароли и реквизиты корпоративной инфраструктуры.

Пути к внешним source задаются переменными окружения и не фиксируют устройство
чьей-либо рабочей машины. `ENDGE_DOCS_URL` задаёт адрес размещения сайта для
навигационных ссылок; он не является endpoint примеров или описанием окружения
пользователя. Перед публикацией проверьте исходное дерево и артефакты Docs,
llms и Knowledge Bundle, включая развёрнутые Markdown includes. Реальные
credentials не должны попадать даже в закрытые details-блоки или примеры curl.

## Controllers: исполняемые примеры

Документация `0.11.0` описывает Core `1.2.0-dev.15` / UI `2.0.0-dev.14`. [Controllers](docs/reference/controllers.md), [полный window recipe](docs/guides/collection-window.md), [retention и кэш страниц](docs/guides/collection-window-cache.md), [короткий маршрут агента](docs/agents/controllers.md). Для запуска установите точную версию `npm install @endge/core@1.2.0-dev.15` и передайте каталог установленного пакета через `--core`.

```bash
node scripts/grade-workspace.mjs --markdown docs/guides/collection-window.md --core /path/to/built/core --each-facet
node docs/public/examples/controllers/source-window.mjs --core /path/to/built/core
node docs/public/examples/controllers/sdk-controller.mjs --core /path/to/built/core
node docs/public/examples/controllers/page-cache.mjs --core /path/to/built/core
```

Source exercise использует нейтральный local mock того же page contract, что browser fixture Configurator; `--endpoint http://127.0.0.1:4180` позволяет переиспользовать уже запущенный fixture API. Default сам владеет ephemeral API и закрывает его после unmount. SDK exercise проверяет provider и instances с реальным Composition owner. Это runtime evidence, а не только syntax grading. Для браузерного host можно отдельно запустить `node docs/public/examples/controllers/mock-api.mjs 4182`.

Для preview под base path используйте `node scripts/preview.mjs --port 4183 --base /endge-docs/` после `pnpm exec vitepress build docs --base /endge-docs/`, `ENDGE_DOCS_URL=/endge-docs pnpm llms:build` и `pnpm knowledge:build`. Все downloads, включая `.mjs`/`.jsonl`, учитывают base.
