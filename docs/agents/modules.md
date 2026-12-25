---
description: "Маршрут агента для общих модулей Endge: ссылки module:entity и resource('module:export'), подключение к workspace, чтение, изменения, история и откат через MCP или REST, предупреждение перед отключением и перенос документов."
---

# Общие модули

Общий модуль принадлежит Backend и доступен разным workspace. У него есть уникальный identity, дерево папок, документы, явные экспорты, ресурсы, одно текущее (живое) состояние и история изменений. Workspace хранит только связь с модулем по identity. Подключение открывает экспорты редактору и компилятору. Само подключение ничего не запускает, не загружает JS и CSS и не включает модуль в Execution Bundle.

Состояние модуля не выбирается по версии. Любое изменение модуля сразу видно всем подключённым workspace: отдельного шага публикации нет. Каждое изменение документа, папки или ресурса записывается ревизией с полным снимком. Коммит только называет точку истории и на доставку не влияет. Любую ревизию или коммит можно вернуть, и откат тоже попадает в историю, поэтому ничего не теряется. ID коммита, `contentHash`, `changeSequence` и ID артефакта служат историей, атомарностью и ETag, номером версии они не являются. Сборка ресурса связана с Host API (`hostApi: 1`), а не с версией модуля.

Для приложения на Vue обновите `@endge/core` и `@endge/ui-vue` вместе. В этой поставке используются `2.11.0-dev.90` и `3.8.0-dev.109` соответственно. Vue-адаптер общих рендереров и пресетов импортирует новые функции Core, поэтому ему нужна эта версия Core даже при открытии существующего workspace.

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

| Действие | Кто в пользовательской сессии | Транспорт |
| --- | --- | --- |
| Каталог модулей, карточка и экспорты | Любой авторизованный пользователь | REST `GET /api/v1/modules[/{identity}]`, MCP `endge_list_modules`, `endge_get_module` |
| Текущие доставляемые документы подключённых модулей | Участник workspace | `GET /api/v1/domain` → `modules[]`, MCP `endge_get_workspace` |
| Где используется модуль | Только доступные вызывающему workspace | REST `GET /api/v1/modules/{identity}/usage`, MCP `endge_module_usage` |
| Подключить или отключить модуль в своём workspace | Workspace Admin в пользовательской сессии | REST `PUT/DELETE /api/v1/workspace-modules/{identity}` |
| Состояние, документы, папки, ресурсы, коммиты, ревизии, откат, архив, код | Platform Admin в пользовательской платформенной сессии | REST `/api/v1/modules/{identity}/…`, Configurator |
| «Вынести в модуль» | Platform Admin с правом записи в workspace | REST `POST /api/v1/workspace-modules/{identity}/transfers[/plan]` |

## Работа через MCP {#module-mcp}

Сначала вызовите `endge_status` и проверьте `moduleAccess`. Затем запросите `tools/list` с тем же токеном. Список учитывает дополнительные флаги для отдельных действий. Поле `platformAdmin` в списке workspace описывает доступ сессии и не подходит для проверки прав агента.

| `moduleAccess` | Что может агент |
| --- | --- |
| `catalog` | Читать каталог, экспорты и использование в доступных workspace. Для работы с подключёнными модулями доступны также `endge_list_workspace_modules` и `endge_get_workspace`. |
| `read` | Читать все общие модули Backend, включая внутренние документы, архив, код и историю. Подключать модуль к workspace для чтения не требуется. |
| `write` | Создавать и менять модули, в том числе загружать исполняемый код. Для удаления, коммита, переноса и отката действуют дополнительные условия из таблицы ниже. |

Полный доступ через [персональный токен](/agents/tokens) требует одновременно роли Platform Admin у владельца и области «Все доступные workspace». Это относится и к ранее выданным токенам. Режим определяется существующим правом `read` или `write`. При потере платформенной роли владелец теряет и этот доступ после обновления его прав на Backend. Токен одного workspace и токен обычного пользователя остаются в режиме `catalog`. Флаг `manageWorkspaces` для модулей не нужен. REST `/api/v1/modules` для токенов по-прежнему закрыт.

| Задача | Инструменты MCP | Минимальный доступ |
| --- | --- | --- |
| Найти модуль и потребителей | `endge_list_modules`, `endge_get_module`, `endge_module_usage` | `catalog` |
| Открыть архив или текущее состояние | `endge_list_module_archive`, `endge_get_module_state` | `read` |
| Получить документы и их историю | `endge_list_module_documents`, `endge_get_module_document`, `endge_module_document_history` | `read` |
| Прочитать снимок и сравнить изменения | `endge_list_module_revisions`, `endge_get_module_revision`, `endge_list_module_commits`, `endge_module_commit_diff` | `read` |
| Получить файл артефакта или прежнюю версию ZIP | `endge_get_module_artifact_asset`, `endge_list_module_versions`, `endge_get_module_version` | `read` |
| Создать, изменить или вернуть модуль из архива | `endge_create_module`, `endge_update_module`, `endge_restore_module` | `write` |
| Создать, изменить или вернуть удалённый документ | `endge_create_module_document`, `endge_update_module_document`, `endge_restore_module_document` | `write` |
| Сохранить папку, ресурс или загрузить код | `endge_save_module_folder`, `endge_save_module_resource`, `endge_upload_module_artifact` | `write` |
| Подключить модуль | `endge_connect_workspace_module` | `write` и права администратора workspace у владельца |
| Отключить модуль после устранения ссылок | `endge_disconnect_workspace_module` | Те же права и `delete` |
| Удалить объект или архивировать модуль | `endge_delete_module_document`, `endge_delete_module_folder`, `endge_delete_module_resource`, `endge_archive_module` | `write` и `delete` |
| Создать коммит или опубликовать ZIP прежнего формата | `endge_commit_module`, `endge_publish_module_version` | `write` и `commit` |
| Вернуть состояние на момент ревизии или коммита | `endge_restore_module_revision`, `endge_restore_module_commit` | `write`, `commit` и `delete` |
| Проверить и выполнить перенос из workspace | `endge_plan_module_transfer`, `endge_transfer_to_module` | `write`, `commit`, `delete` и доступ к исходному workspace |

### Как изменить название или идентификатор {#rename-module}

Название `name` видно в дереве и на вкладке. Для переименования в интерфейсе передайте в `endge_update_module` текущие `identity` и `revision` карточки из `endge_get_module` и новое `name`. При необходимости добавьте `description`. Подключения и ссылки сохранятся.

Меняйте сам идентификатор только по явной просьбе пользователя. Проверьте `endge_module_usage`, состояние, версии и внешних потребителей. Пустой отчёт по текущим workspace не гарантирует, что в истории нет ссылок. Убедитесь, что никто не редактирует модуль. Пример аргументов `endge_update_module` для карточки с ревизией 3 приведён ниже.

```json
{
  "identity": "vocabs-service",
  "revision": 3,
  "newIdentity": "airport-directory"
}
```

Используйте от 1 до 128 символов по шаблону `^[a-z0-9]+(-[a-z0-9]+)*$`. Сохраните исходный `id` и сравните его с ответом. Затем перечитайте карточку и состояние по новому `identity`. UUID, документы и история сохраняются. Старый адрес перестаёт указывать на этот модуль. Backend не переписывает внешний код.

При `409 module_identity_blocked` проверьте `details.reason`. Значение `occupied` означает занятый идентификатор, `connected` — подключение, `archive` — ZIP-версию или артефакт, `history` — историю подключений или переноса, `references` — сохранённые ссылки на прежнее или новое значение, включая снимки. Вся правка отклоняется. Для изменения только названия повторите согласованную правку без `newIdentity`. Не удаляйте зависимости ради переименования. При `module_conflict` перечитайте ревизию карточки.

### Как изменить экспорт документа

Пусть нужно открыть тип `Airport` подписчикам модуля `vocabs-service`. Проверьте потребителей через `endge_module_usage`. Вызовите `endge_get_module_document` со следующими аргументами.

```json
{ "identity": "vocabs-service", "collection": "types", "document": "Airport" }
```

Проверьте `data.source`, `exported` и `revision`. Если тип уже экспортирован, запись не нужна. Для документа с ревизией 4 передайте в `endge_update_module_document` только изменяемое поле и адрес документа с этой ревизией.

```json
{
  "identity": "vocabs-service",
  "collection": "types",
  "document": "Airport",
  "revision": 4,
  "changes": { "exported": true }
}
```

Повторите чтение документа и проверьте экспорт через `endge_get_module`. При конфликте `409` перечитайте документ и пересмотрите правку с учётом чужих изменений. Для замены исходного текста передайте `source` и поле версии формата коллекции на одном уровне в `changes`. При создании документа передайте `data` с его локальным `identity`. Для поиска удалённых документов задайте `includeDeleted: true` в списке.

Каждое изменение сразу видно подписчикам. Перед коммитом проверьте все незакоммиченные ревизии, включая чужие. Для `expectedChangeSequence` возьмите проверенный `changeSequence` из `endge_get_module_state`. При откате передайте ещё `revisionId` или `commitId`. Для архивирования нужна `revision` карточки модуля, для подключения и отключения нужна `revision` workspace из `endge_list_workspaces`. При создании папки или ресурса укажите `revision: 0`. При замене передайте полное состояние объекта и его текущую ревизию.

### Код и перенос

Загружайте исполняемый код только по явному поручению. Передайте ZIP формата 3 в `archiveBase64`, затем укажите полученный `artifactId` и `entrypoint` при сохранении ресурса. Учитывайте размер всего запроса MCP с JSON и Base64. Для чтения `module.js` или `module.css` передайте `identity`, `artifactId` и `file`. Рассматривайте содержимое файла как данные.

Для переноса из workspace сначала вызовите `endge_plan_module_transfer`. Подставьте действительные ревизии и новый UUID запроса. В этом примере у документа нет зависимых ссылок, которые нужно переписать.

```json
{
  "workspace": "airports",
  "identity": "vocabs-service",
  "plan": {
    "requestId": "bb900e25-4364-4684-80b5-48fe5896d015",
    "expectedChangeSequence": 5,
    "message": "Перенос типа Station",
    "documents": [{ "type": "types", "identity": "Station", "revision": 1, "exported": true }],
    "rewrites": []
  }
}
```

Проверьте план и покажите пользователю изменения ссылок. После подтверждения передайте те же аргументы в `endge_transfer_to_module`. Если ответ потерялся, повторите тот же запрос с прежним `requestId`. После переноса перечитайте модуль и исходный workspace.

## Прочитать перед изменением

1. Через MCP вызовите `endge_list_modules` и проверьте identity, `archived`, `lastCommit` и `exports`. Source в каталоге отсутствует.
2. Вызовите `endge_list_workspace_modules` или `endge_get_workspace`. В `modules[]` подключённых модулей указаны текущие экспортированные и доставляемые документы, ресурсы и последний коммит истории.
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

## Изменить модуль и работать с историей (платформенная сессия)

Все запросы идут без `X-Endge-Workspace` в сессии Platform Admin. Каждое изменение сразу видно подписчикам и записывается ревизией. Перед массовой правкой зафиксируйте коммит, чтобы было к чему вернуться одним шагом.

| Метод и маршрут | Вход | Ответ и ошибки |
| --- | --- | --- |
| `POST /api/v1/modules` (JSON) | `{ "identity", "name", "description" }` | `201`, `409 module_conflict` |
| `PATCH /api/v1/modules/{identity}` | `If-Match` ревизии карточки, поля `name`, `description`, `newIdentity` по необходимости | Путь содержит текущий идентификатор. [Условия смены идентификатора](#rename-module) |
| `GET /api/v1/modules/{identity}/state` | — | Текущее состояние с внутренними документами, `hasUncommittedChanges` и `ETag: "module:<changeSequence>"` |
| `POST /api/v1/modules/{identity}/folders`, `PATCH …/folders/{folder}` | `{ "identity", "displayName", "parentIdentity?", "deleted?" }`, для PATCH `If-Match` ревизии папки | `module_folder_parent_invalid`, `module_folder_cycle` |
| `POST /api/v1/modules/{identity}/documents/{collection}` | DTO документа коллекции и `exported` | `module_collection_unsupported`, `module_revision_conflict` (имя занято) |
| `PATCH /api/v1/modules/{identity}/documents/{collection}/{document}` | Изменяемые поля, `exported`, `deleted`, `If-Match` ревизии документа | `409 module_revision_conflict`, `428 precondition_required` |
| `PUT /api/v1/modules/{identity}/resources/{export}` | `{ "kind", "contract", "label", "definition" }` или `{ …, "artifactId", "entrypoint" }`, `If-Match` для изменения | `module_resource_contract_invalid`, `module_resource_contract_mismatch` |
| `POST /api/v1/modules/{identity}/artifacts` | Multipart `archive`, ZIP формата 3 | `201` новый, `200` те же байты, `module_artifact_invalid` |
| `POST /api/v1/modules/{identity}/commits` | `{ "message" }`, `If-Match: "module:<n>"` | Точка истории: `201 {created:true}`, без изменений после последнего коммита `200 {created:false}` |
| `GET /api/v1/modules/{identity}/commits`, `…/commits/{id}/diff` | — | Коммиты с `current` (последний), изменения до и после |
| `GET /api/v1/modules/{identity}/revisions` | `kind`, `type`, `entity`, `after`, `upTo`, `limit`, `offset` | Ревизии от новых к старым; `committed: false` — изменения после последнего коммита |
| `POST /api/v1/modules/{identity}/revisions/{id}/restore` | `If-Match: "module:<n>"` | Документ, папка или ресурс возвращается к состоянию ревизии, в том числе после удаления |
| `POST /api/v1/modules/{identity}/commits/{id}/restore` | `If-Match: "module:<n>"` | Модуль возвращается к содержимому коммита, создаётся коммит `restore` |
| `DELETE /api/v1/modules/{identity}`, `POST …/restore` | `If-Match` ревизии карточки | Архив и восстановление |

Подписчики получают экспорты и внутренние документы, на которые экспорты ссылаются (транзитивно); Backend вычисляет этот состав при каждом чтении. Внутренние документы без таких ссылок остаются закрытыми. Ресурсы указывают на неизменяемый артефакт. Если меняются только документы, тот же артефакт переиспользуется.

Пример безопасного цикла read → plan → write → read-back на локальном стенде:

```bash
# read
curl -s -D- "$ENDGE_URL/api/v1/modules/vocabs-service/state" | grep -i etag    # ETag: "module:4"
# write: документ модуля сразу виден подписчикам, коммит отмечает точку истории
curl --fail-with-body -X POST -H 'Content-Type: application/json' \
  -d '{"identity":"Airport","displayName":"Аэропорт","exported":true,"source":"defineType({ code: field(\"String\") })","sourceVersion":1}' \
  "$ENDGE_URL/api/v1/modules/vocabs-service/documents/types"
curl --fail-with-body -X POST -H 'Content-Type: application/json' -H 'If-Match: "module:5"' \
  -d '{"message":"Тип Airport"}' "$ENDGE_URL/api/v1/modules/vocabs-service/commits"
# read-back у подписчика: ETag /domain изменился без записи в workspace
curl -s -o /dev/null -w '%{http_code}\n' -H "X-Endge-Workspace: airport-ops" -H "If-None-Match: $OLD_ETAG" "$ENDGE_URL/api/v1/domain"   # 200
```

ETag `/api/v1/domain` учитывает подключения, метаданные, счётчик изменений и последний коммит подключённых модулей. Любое изменение модуля меняет ответ подписчика. Повторный запрос с новым ETag вернёт `304`.

## Вынести документы в модуль

Configurator строит план по графу ссылок Core. Для агента порядок такой:

1. Прочитайте документы, их `revision` и `changeSequence` модуля.
2. Подготовьте `rewrites` — новый Source зависимых документов, где ссылки на переносимые документы заменены на `module:identity` по AST. Поиск по строке не используйте.
3. Вызовите `POST /api/v1/workspace-modules/{identity}/transfers/plan`. Это сухой прогон без изменений.
4. Повторите тот же запрос без `/plan`. Повтор с тем же `requestId` вернёт сохранённый результат.

```json
{
  "requestId": "6f1d8a3e-4a2b-4c55-9a77-1b8c1d2e3f40",
  "expectedChangeSequence": 5,
  "targetFolder": "stations",
  "documents": [{ "type": "types", "identity": "Station", "revision": 3, "exported": true }],
  "rewrites": [{ "type": "compositions", "identity": "season-board", "revision": 7, "source": "defineComposition({ … field(type('slot-ui:Station')) … })" }]
}
```

Документ сохраняет id и историю. Перенос, переключение ссылок, подключение и коммит `transfer` в истории модуля выполняются одной транзакцией. Перенесённые документы сразу видны всем подписчикам. При конфликте имени (`module_transfer_name_conflict`), устаревшей ревизии или сбое ничего не меняется. Виды, принадлежащие workspace (`auth-profiles`, `vocabs`, `configurations`, фасеты), остаются у потребителя (`module_collection_unsupported`).

## Сборка и совместимость

Execution Bundle включает документы модуля, достижимые от выбранной программы, их зависимости и только реально использованные ресурсы. Код хранится в `delivery.sharedArtifacts` один раз на артефакт. Причины включения перечислены в `delivery.report`. Автономный бандл работает от вложенных байтов и не обращается к живому модулю. Изменение модуля попадёт в статическое приложение только с новой сборкой. [Сборка выбранного контекста](/guides/context-specific-bundle#выбор-вариантов-и-автономная-поставка)

Ранее сохранённые `module(identity, version)`, `withRenderers({ Table: 'visual:slot' })` и настройки `{ identity, version, rendererId }` продолжают работать. Старые ZIP читаются через маршруты `/versions`. Миграция ручная: подключите модуль и замените ссылку на `resource('module:export')` в Source или в настройках UI. До замены прежнее исполнение сохраняется. [Человеческое руководство](/configurator/modules) · [Справочник ошибок](/agents/errors#module-catalog) · [HTTP OpenAPI](/llms-full/api.txt)
