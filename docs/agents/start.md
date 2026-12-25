---
description: "Короткий маршрут агента по задаче: серверная пагинация, Query и Actions, сборка по фасетам, точные версии, авторинг и доступ к API."
---

# Выберите задачу

Создаёте или меняете документы workspace? Начните с [правил работы с документами Endge](/agents/authoring-rules).

## Controllers и двунаправленный скролл

Core `1.2.0-dev.15` / UI `2.0.0-dev.14` поддерживает code-owned [Controllers](/reference/controllers) и [скользящее окно cursor/offset](/guides/collection-window). Начните с [короткого маршрута агента](/agents/controllers): полный Store/guarded Update/Query/typed SFC/Composition и исполнимые Source/SDK exercises. Controller объявляется в Source Composition или через SDK.


Для чтения документации и исходников токен Endge не нужен. Авторизацию
подключайте, когда задача требует доступа к workspace или API стенда.
Сначала откройте нужный маршрут, затем точные контракты по ссылкам внутри него.
Большой [llms-agent.txt](/llms-agent.txt) — дополнительный сборник для работы
через HTTP API/MCP, а не обязательное чтение перед любым вопросом.

## Возможности таблицы и работа с данными

| Задача / поисковые слова | Короткий ответ | Читать сначала |
| --- | --- | --- |
| Скользящее окно, infinite scroll, cursor / offset, load before/after | Controller управляет bounded retained window, Table сообщает viewport | [Маршрут Controllers/window](/agents/controllers), [полный рецепт](/guides/collection-window) |
| Серверная страница с внешними кнопками | Параметризованный Query и внешнее управление; готового server mode Table нет | [Ручной рецепт прежнего baseline](/sfc-tables/server-paging) |
| Повторный запрос, новые параметры, REST, GraphQL variables | Query получает props; Action вызывает Query с input; в Composition повторный запуск объявляется hook | [Query](/reference/query), [Action](/reference/action), [Composition hooks](/reference/composition#hooks) |
| Обновить запрос при изменении поля Store | Добавьте `onChange(fromData('alias.path')).run('queryAlias')` в Composition | [Запрос по полю Store](/reference/composition#запрос-по-полю-store) |
| Кэшировать REST-ответ с ETag, в том числе несколько списков из одного GET | Включите `.cache({ storage: 'indexeddb', strategy: 'network-first' })` у Query-ноды в Composition. Для самостоятельного словаря доступен REST Vocab | [Сквозной пример](/guides/rest-dictionaries) · [Правила авторинга](/agents/authoring-rules#cache-rest-response) |
| Убрать Mock-данные из Bundle, ускорить загрузку приложения, всегда поставлять Mock | В дереве без `mock` Mock-данные не поставляются. Чтобы поставлять их всегда, задайте `includeMocks: true` в Composition | [Поставка Mock-данных](/reference/composition#поставка-mock-данных) · [Правила авторинга](/agents/authoring-rules#mock-delivery) |
| Проверить таблицу или значения Store в запущенном приложении | В Endge DevTools раскройте Composition или выберите отрисованную ячейку на странице | [Endge DevTools](/tools/devtools) |
| Проверить runtime на внутреннем HTTPS-стенде | Соберите UI с `ENDGE_DEVTOOLS_BUILD=1` для выбранного контура и разрешите доступ к сайту в панели Endge | [Отладка на стенде](/tools/devtools#deployed-app) |
| Написать кастомный SFC-рендерер с поддержкой DevTools | Передайте атрибуты на корневой DOM-элемент и сохраните контекст инспекции при рендере дочерних узлов | [Кастомные рендереры](/tools/devtools#custom-renderers) |
| Клиентские страницы или виртуальный скролл | Table делит или виртуализирует уже загруженные rows | [Пейджинг и виртуализация](/sfc-tables/paging-and-virtualization) |
| Показать колонку по условию, объединить два варианта таблицы | Объявите один Component SFC и задайте `if="showDefaults"` на прямом `Column`. Передайте флаг отображения и готовые значения из Composition | [Видимость колонок](/sfc-tables/column-management#видимость) |
| Серверная фильтрация и сортировка | Их выполняет API источника; Query передаёт параметры. Сортировка Table применяется только к загруженным rows | [Серверный рецепт](/sfc-tables/server-paging), [данные и фильтры](/sfc-tables/data-search-filters) |
| Группировка, grouping, aggregation, groupBy | API может вернуть сводные строки; раскрываемые группы и агрегаты не объявлены публичным Table API | [Матрица сценариев](/sfc-tables/server-paging#capabilities) |
| Что означает lazy; можно ли использовать pageChanged для backend | lazy не включает серверный режим; pageChanged описывает локальные страницы | [Ограничения пагинатора](/sfc-tables/server-paging#table-boundary) |

Отсутствие готового режима Table не означает отсутствие параметризованных
запросов в Core. Наличие GraphQL или опций в TanStack само по себе не доказывает
поддержку пагинации API источника или renderer-neutral контракта таблицы.

## Остальные задачи

| Задача | Маршрут |
| --- | --- |
| Проверить установленную версию, npm latest/dev, GitHub main/tag | [Репозитории и версии](/agents/repositories#versions) |
| Создать или изменить Source документа | [Авторинг](/agents/authoring), затем [примеры HTTP DTO](/agents/document-examples) |
| Собрать несколько документов в экран | [Вертикальный срез](/agents/vertical-slice) |
| Собрать Bundle для одного заказчика, выбрать фасеты, исключить чужие ветки | Компиляция от фиксированной startup Composition с `startup-composition / effective-context`; [полный пример и ограничения](/guides/context-specific-bundle), [порядок действий агента](/agents/authoring#сборка-и-поставка-выбранного-контекста) |
| Создать TimelineChart в JS, TypeScript или Vue | [Пример приложения](/guides/timeline) и [указатель API](/reference/contracts/timeline/) |
| Добавить TimelineChart или синхронизировать несколько шкал | [Timeline через MCP](/agents/timeline) |
| Сослаться на общий модуль, назначить `resource('m:export')` рендереру или пресету, подключить или отключить модуль, вынести документ в модуль | [Общие модули](/agents/modules) |
| Читать/изменять workspace через HTTP API | [Руководство](/agents/), затем [токены](/agents/tokens) и нужная группа [API](/llms-full/api.txt) |
| Подключить MCP | [MCP](/agents/mcp) |
| Разобрать ошибку | [Коды ошибок](/agents/errors), затем исходники точной версии |

В выводе указывайте отдельно возможность платформы, готовую настройку Table,
версию проверенного пакета и факт проверки работающего приложения.


Для retention, memory/IndexedDB и политик обновления окна: [кэш страниц](/guides/collection-window-cache.md). Версии пакетов и команды запуска указаны в руководстве.
