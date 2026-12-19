---
description: "Маршрут агента для общих модулей Endge: ссылки module:entity и resource('module:export'), подключение к workspace, чтение через MCP, публикация и история через REST в платформенной сессии, предупреждение перед отключением и перенос документов."
---

# Общие модули

Общий модуль принадлежит Backend и доступен разным workspace. У него есть стабильный identity, дерево папок, документы, явные экспорты, ресурсы, история коммитов и одно текущее опубликованное состояние. Workspace хранит только связь с модулем по identity. Подключение открывает экспорты редактору и компилятору. Само подключение ничего не запускает, не загружает JS и CSS и не включает модуль в Execution Bundle.

Состояние модуля не выбирается по версии. Workspace следует за текущим опубликованным коммитом. ID коммита, `contentHash` и ID артефакта служат историей, атомарностью и ETag, номером версии они не являются. Сборка ресурса связана с Host API (`hostApi: 1`), а не с версией модуля.

Для приложения на Vue обновите `@endge/core` и `@endge/ui-vue` вместе. В этой поставке используются `2.10.0-dev.89` и `3.7.0-dev.108` соответственно. Vue-адаптер общих рендереров и пресетов импортирует новые функции Core, поэтому ему нужна эта версия Core даже при открытии существующего workspace.

## Ссылки в Source

| Что | Синтаксис | Разрешение |
| --- | --- | --- |
| Документ модуля | `type('vocabs-service:Airport')`, `query('vocabs-service:airports')`, `composition('vocabs-service:airport-catalog')`, `field(type('vocabs-service:Airport'))` | Первый сегмент — identity модуля. Доступны только экспортированные документы подключённого модуля |
| Ресурс модуля | `resource('slot-ui:compact-table')` | Рендерер или пресет из экспортов подключённого модуля |
| Локальный документ | `query('airports')` | Документ текущего workspace. Одноимённые документы модуля и workspace сосуществуют |

Внутренние ссылки документа модуля, например `query('airports')` внутри `vocabs-service:airport-catalog`, разрешаются в документы этого же модуля, а не в одноимённые документы потребителя. Экспортированная Composition может использовать внутренние Query, Store и Type своего модуля. Потребитель обращается только к публичному входу.

Рендерер назначается экземпляру компонента прямо в `withRenderers`. Повторно используемый ресурс объявляется под именем в `resources`:

```ts
defineComposition({
  resources: { loadView: resource('slot-ui:resource-load') },
  runtimes: {
    table: component('slot-season-table').withRenderers({ Table: resource('slot-ui:compact-table') }),
    directory: composition('vocabs-service:airport-catalog'),
  },
})
```

Объявленный в `resources` пресет TimelineChart используется в SFC по имени из его определения: `<TimelineChart preset="resource-load" />`. `contextSwitch` выбирает между ссылками на документы или совместимые ресурсы, в том числе внутри `withRenderers`. Компилятор проверяет все ветки, а сборка фасета включает только выбранную. [Синтаксис и диагностики](/reference/composition#общие-модули-и-resource)

## Права и область

| Действие | Кто | Транспорт |
| --- | --- | --- |
| Каталог модулей, карточка и экспорты | Любой авторизованный пользователь | REST `GET /api/v1/modules[/{identity}]`, MCP `endge_list_modules`, `endge_get_module` |
| Опубликованные документы подключённых модулей | Участник workspace | `GET /api/v1/domain` → `modules[]`, MCP `endge_get_workspace` |
| Где используется модуль | Только доступные вызывающему workspace | REST `GET /api/v1/modules/{identity}/usage`, MCP `endge_module_usage` |
| Подключить или отключить модуль в своём workspace | Workspace Admin в пользовательской сессии | REST `PUT/DELETE /api/v1/workspace-modules/{identity}` |
| Черновик, документы, папки, ресурсы, публикация, история, восстановление, архив, код | Platform Admin в пользовательской платформенной сессии | REST `/api/v1/modules/{identity}/…`, Configurator |
| «Вынести в модуль» | Platform Admin с правом записи в workspace | REST `POST /api/v1/workspace-modules/{identity}/transfers[/plan]` |

Персональный токен (PAT) не получает платформенных мутаций и не публикует JS. Токен на все доступные workspace не приравнивается к сессии Platform Admin. Раздел `/api/v1/modules` закрыт для PAT (`access_token_route_forbidden`). Читать модули агент с PAT может через MCP и `/api/v1/domain`. Подключение и отключение требуют административной сессии и отклоняют токены (`access_token_admin_forbidden`). Для изменения модуля попросите пользователя выполнить шаг в Configurator или передать REST-вызов в его сессии. [Персональные токены](/agents/tokens)

## Прочитать перед изменением

1. Через MCP вызовите `endge_list_modules` и проверьте identity, `archived`, `publishedCommit` и `exports`. Source в каталоге отсутствует.
2. Вызовите `endge_list_workspace_modules` или `endge_get_workspace`. В `modules[]` подключённых модулей указаны текущий коммит, экспортированные и доставляемые документы, а также ресурсы.
3. Для ссылки выберите экспорт нужного вида. Тип должен иметь вид `types`. Для `withRenderers` нужен ресурс с контрактом `sfc-renderer:<Tag>`, для пресета TimelineChart — `timeline-preset`.
4. Перед заменой или отключением модуля вызовите `endge_module_usage` с `workspace`. `connected: true` и пустой `references` означают, что модуль подключён и отчёт не нашёл ссылок. `conditional: true` помечает условную ссылку. Для точного условия и контекста прочитайте Source соответствующего документа.

```json
{ "name": "endge_module_usage", "arguments": { "identity": "slot-ui", "workspace": "airport-ops" } }
```

Ответ:

```json
{
  "items": [{
    "workspace": "airport-ops", "displayName": "Airport ops", "connected": true,
    "references": [
      { "source": "document", "documentType": "compositions", "identity": "season-board", "target": "slot-ui:compact-table", "call": "resource" },
      { "source": "configuration", "path": "defaultRenderers.Table", "target": "slot-ui:wide-table", "call": "resource" }
    ]
  }],
  "total": 1
}
```

## Записать ссылку в документ workspace

Используйте обычный цикл документа. [Авторинг Source](/agents/authoring)

1. Прочитайте документ (`endge_get_document`) и его `revision`.
2. Измените Source и укажите `resource('slot-ui:compact-table')` или `query('vocabs-service:airports')`.
3. Сохраните его через `endge_update_document` с текущей `revision`. В REST передайте `PATCH /api/v1/compositions/{identity}` с `If-Match: "<revision>"`.
4. Перечитайте документ и проверьте компиляцию. Ошибки `module-not-connected`, `module-export-private`, `module-export-missing`, `module-resource-missing`, `module-resource-contract` и `module-reference-escapes-owner` означают ссылку на неподключённый модуль, внутренний документ, отсутствующий экспорт, неверный вид или выход документа модуля за пределы владельца.

Назначение по умолчанию для workspace хранится в `configuration.defaultRenderers` как `{ "Table": { "resource": "slot-ui:compact-table" } }`. Для пресета используется `configuration.timelinePresets` в форме `[{ "resource": "slot-ui:resource-load", "name": "resource-load" }]`. Подключение модуля не меняет эти настройки. Выбор в Composition имеет приоритет над настройкой workspace.

## Подключить и отключить модуль

Подключение и отключение меняют только текущий workspace. Обе операции идемпотентны и защищены ревизией workspace из `GET /api/v1/domain` (`workspace.state.revision`):

```bash
curl --fail-with-body -X PUT \
  -H "X-Endge-Workspace: airport-ops" -H 'If-Match: "12"' \
  "$ENDGE_URL/api/v1/workspace-modules/slot-ui"
```

Ответ `200 {"moduleIdentity":"slot-ui","connected":true,"changed":true,"workspaceRevision":13}`. Повтор вернёт `changed: false`. Устаревшая ревизия даёт `409 revision_conflict`, подключение архивного модуля — `409 module_archived`.

Перед отключением прочитайте `GET /api/v1/workspace-modules/{identity}/usage`, тот же отчёт, что видит Configurator. Пока список не пуст, не отключайте модуль: замените ссылки в документах, настройках UI и ветках `contextSwitch`. Backend при отключении проверяет только права и ревизию, граф ссылок он не обходит. Ссылки, оставшиеся после прямого `DELETE`, компилятор покажет как `module-not-connected`. Уже собранные бандлы отключению не мешают.

## Изменить и опубликовать модуль (платформенная сессия)

Все запросы идут без `X-Endge-Workspace` в сессии Platform Admin. Изменения черновика не видны подписчикам до публикации.

| Метод и маршрут | Вход | Ответ и ошибки |
| --- | --- | --- |
| `POST /api/v1/modules` (JSON) | `{ "identity", "name", "description" }` | `201`, `409 module_conflict` |
| `GET /api/v1/modules/{identity}/draft` | — | Черновик и `ETag: "draft:<n>"` |
| `POST /api/v1/modules/{identity}/folders`, `PATCH …/folders/{folder}` | `{ "identity", "displayName", "parentIdentity?", "deleted?" }`, для PATCH `If-Match` ревизии папки | `module_folder_parent_invalid`, `module_folder_cycle` |
| `POST /api/v1/modules/{identity}/documents/{collection}` | DTO документа коллекции и `exported` | `module_collection_unsupported`, `module_revision_conflict` (имя занято) |
| `PATCH /api/v1/modules/{identity}/documents/{collection}/{document}` | Изменяемые поля, `exported`, `deleted`, `If-Match` ревизии документа | `409 module_revision_conflict`, `428 precondition_required` |
| `PUT /api/v1/modules/{identity}/resources/{export}` | `{ "kind", "contract", "label", "definition" }` или `{ …, "artifactId", "entrypoint" }`, `If-Match` для изменения | `module_resource_contract_invalid`, `module_resource_contract_mismatch` |
| `POST /api/v1/modules/{identity}/artifacts` | Multipart `archive`, ZIP формата 3 | `201` новый, `200` те же байты, `module_artifact_invalid` |
| `POST /api/v1/modules/{identity}/commits` | `{ "message", "delivered": ["queries:airports-source"] }`, `If-Match: "draft:<n>"` | `201 {created:true}`, повтор без изменений `200 {created:false}` |
| `GET /api/v1/modules/{identity}/commits`, `…/commits/{id}/diff` | — | История с `current`, изменения до и после |
| `POST /api/v1/modules/{identity}/commits/{id}/restore` | `If-Match: "draft:<n>"` | Новый текущий коммит с прежним содержимым |
| `DELETE /api/v1/modules/{identity}`, `POST …/restore` | `If-Match` ревизии карточки | Архив и восстановление |

`delivered` перечисляет внутренние документы, которые нужны экспортам и будут доставлены подписчикам. Configurator вычисляет этот список по графу ссылок. Без поля доставляются все документы. Ресурсы указывают на неизменяемый артефакт. Если меняются только документы, тот же артефакт переиспользуется.

Пример безопасного цикла read → plan → write → read-back на локальном стенде:

```bash
# read
curl -s -D- "$ENDGE_URL/api/v1/modules/vocabs-service/draft" | grep -i etag    # ETag: "draft:4"
# write: документ модуля, затем публикация
curl --fail-with-body -X POST -H 'Content-Type: application/json' \
  -d '{"identity":"Airport","displayName":"Аэропорт","exported":true,"source":"defineType({ code: field(\"String\") })","sourceVersion":1}' \
  "$ENDGE_URL/api/v1/modules/vocabs-service/documents/types"
curl --fail-with-body -X POST -H 'Content-Type: application/json' -H 'If-Match: "draft:5"' \
  -d '{"message":"Тип Airport"}' "$ENDGE_URL/api/v1/modules/vocabs-service/commits"
# read-back у подписчика: ETag /domain изменился без записи в workspace
curl -s -o /dev/null -w '%{http_code}\n' -H "X-Endge-Workspace: airport-ops" -H "If-None-Match: $OLD_ETAG" "$ENDGE_URL/api/v1/domain"   # 200
```

ETag `/api/v1/domain` учитывает подключения, метаданные и текущие коммиты подключённых модулей. Публикация модуля меняет ответ подписчика. Повторный запрос с новым ETag вернёт `304`.

## Вынести документы в модуль

Configurator строит план по графу ссылок Core. Для агента порядок такой:

1. Прочитайте документы, их `revision` и `draftSequence` модуля.
2. Подготовьте `rewrites` — новый Source зависимых документов, где ссылки на переносимые документы заменены на `module:identity` по AST. Поиск по строке не используйте.
3. Вызовите `POST /api/v1/workspace-modules/{identity}/transfers/plan`. Это сухой прогон без изменений.
4. Повторите тот же запрос без `/plan`. Повтор с тем же `requestId` вернёт сохранённый результат.

```json
{
  "requestId": "6f1d8a3e-4a2b-4c55-9a77-1b8c1d2e3f40",
  "expectedDraftSequence": 5,
  "targetFolder": "stations",
  "documents": [{ "type": "types", "identity": "Station", "revision": 3, "exported": true }],
  "rewrites": [{ "type": "compositions", "identity": "season-board", "revision": 7, "source": "defineComposition({ … field(type('slot-ui:Station')) … })" }]
}
```

Документ сохраняет id и историю. Перенос, переключение ссылок, подключение и публикация коммита выполняются одной транзакцией. При конфликте имени (`module_transfer_name_conflict`), устаревшей ревизии или сбое ничего не меняется. Виды, принадлежащие workspace (`auth-profiles`, `vocabs`, `configurations`, фасеты), остаются у потребителя (`module_collection_unsupported`).

## Сборка и совместимость

Execution Bundle включает документы модуля, достижимые от выбранной программы, их зависимости и только реально использованные ресурсы. Код хранится в `delivery.sharedArtifacts` один раз на артефакт. Причины включения перечислены в `delivery.report`. Автономный бандл работает от вложенных байтов и не обращается к живому модулю. Опубликованное изменение попадёт в статическое приложение только с новой сборкой. [Сборка выбранного контекста](/guides/context-specific-bundle#выбор-вариантов-и-автономная-поставка)

Ранее сохранённые `module(identity, version)`, `withRenderers({ Table: 'visual:slot' })` и настройки `{ identity, version, rendererId }` продолжают работать. Старые ZIP читаются через маршруты `/versions`. Миграция ручная: подключите модуль и замените ссылку на `resource('module:export')` в Source или в настройках UI. До замены прежнее исполнение сохраняется. [Человеческое руководство](/configurator/modules) · [Справочник ошибок](/agents/errors#module-catalog) · [HTTP OpenAPI](/llms-full/api.txt)
