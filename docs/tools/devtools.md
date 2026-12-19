---
description: "Endge DevTools: подключение к Vite, диагностика Composition и сохранение props, строк и ячеек при написании собственных SFC-рендереров."
---

# Endge DevTools

Endge DevTools показывает запущенные Composition, значения Store, входы и
выходы Query и props экземпляров Component SFC. Для инспекции строк и ячеек
в этой поставке используются `@endge/devtools@0.4.0-dev.18`,
`@endge/ui-vue@3.7.0-dev.108` и Chrome-расширение из релиза DevTools.
Вложенные объекты и массивы подгружаются при раскрытии в панели.

## Подключить к приложению

Добавьте `@endge/devtools` в devDependencies. В существующем Vite-конфиге
добавьте плагин в массив `plugins`.

```ts
import { endgeDevtools } from '@endge/devtools/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [endgeDevtools()],
})
```

Плагин использует существующий экземпляр Endge приложения. Клиент
подключается к локальному Vite-серверу и отсутствует в обычной сборке `vite build`.
Скачайте ZIP расширения из GitHub Release, распакуйте его и загрузите папку
через **Load unpacked** в `chrome://extensions`. После установки или
обновления расширения перезагрузите страницу локального приложения.
[Релизы Endge DevTools](https://github.com/endge-lab/devtools/releases)

## Отладить приложение на стенде {#deployed-app}

Для разовой отладки на внутреннем HTTPS-стенде передайте
`ENDGE_DEVTOOLS_BUILD=1` процессу сборки приложения. Пример для локальной сборки:

```sh
ENDGE_DEVTOOLS_BUILD=1 pnpm build
```

В Docker передайте этот параметр на стадии сборки UI. Выберите job стенда
с ограниченным доступом и проверьте, что у образа собственный тег. Обычная
сборка, в том числе `vite build --mode development` без флага, исключает
DevTools-клиент. Конфигурация backend и workspace берётся из приложения.

Откройте страницу стенда и панель **Endge**, разрешите доступ к показанному
сайту в Chrome и обновите страницу. При следующем открытии этого сайта Chrome
использует сохранённое разрешение. Его можно отозвать в настройках расширения.
Чтобы отключить диагностику на стенде, выпустите обычную сборку приложения.

Для приёмки проверьте наличие `meta[name="endge-devtools"][content="build"]`
в HTML со флагом и отсутствие маркера и клиента в обычной сборке. В панели
раскройте Composition и выберите SFC на странице, чтобы увидеть его props.

## Найти строку или ячейку

Откройте панель Endge в Chrome DevTools. Раскройте компонент с таблицей и
выберите строку по её `row-key`. Внутри строки можно раскрыть ячейки по
колонкам. Для отрисованной ячейки панель показывает её содержимое. Для
строки вне видимой области она показывает шаблон колонки. Наведение
подсвечивает отрисованный элемент, а выбор на странице открывает его в
дереве. Подробнее о ключах строк и механизме отображения.
[Справочник таблиц](/sfc-tables/paging-and-virtualization)

Для проверки кэша откройте Query и Store в дереве Composition, чтобы
сопоставить outputs и значения Store. HTTP-статус и заголовки проверяйте
на вкладке Network браузера. [Сценарий проверки ETag](/guides/rest-dictionaries#как-проверить)

## Как сохранить инспекцию в кастомном рендерере {#custom-renderers}

`SFC_Renderer` передаёт активную сессию инспекции в `input.context`.
`SFCRender_Base` регистрирует узел с вычисленными props, готовит атрибуты
для выбора элемента на странице и связывает дочерние узлы с родителем.
Кастомный рендерер сохраняет эту связь, когда передаёт `input.attrs`
в корневой DOM-элемент и использует подготовленные дочерние узлы из
`input.children`.

Для простых тегов вроде `Badge` базовый проход уже выполняет адаптер.

```ts
import type { SFCVueRenderFunction } from '@endge/ui-vue'

export const renderBadge: SFCVueRenderFunction = input =>
  input.h('span', input.attrs, input.children)
```

Атрибуты включают `data-endge-inspect-id` и обработчик размонтирования,
когда инспекция активна. Если корневой элемент создаёт Vue-компонент,
убедитесь, что он передаёт эти атрибуты на свой DOM-элемент. Если рендерер
делегирует работу штатному `Table`, передайте ему исходный `input` целиком.
Базовый проход выполнит штатный рендерер.
[Регистрация рендереров в модуле](/configurator/modules#рендереры-и-пресеты-рабочего-пространства)
· [Контракты UI Vue](/reference/contracts/ui-vue/ui)

### Свой рендерер Table {#custom-table-renderer}

Свой `Table`, который сам обрабатывает узел и отрисовывает строки,
оберните в `SFCRender_Base` один раз. Он получает `rows` и `row-key`
из уже вычисленных `input.props`. Для содержимого ячейки расширьте
контекст по пути `…/table:<nodeId>/row:<rowId>/column:<columnKey>`.
Используйте идентификатор строки из самой таблицы и ключ колонки из
`Column`. По этому пути DevTools связывает содержимое ячейки с нужной
строкой и колонкой. Строки, которые загружены, но сейчас отсутствуют в DOM,
панель берёт из `rows`.

Функция ниже вызывается из рендера ячейки внутри такого `Table`.
`input` поступает из `SFCRender_Base`, а `nodes` содержит узлы
скомпилированного шаблона ячейки.

```ts
import type { RComponentSFC_IR_Node } from '@endge/core'
import type { SFCVueRenderElementInput } from '@endge/ui-vue'
import { extendSFCVueRenderContext, renderSFCNodes } from '@endge/ui-vue'

export function renderCellContent(
  input: SFCVueRenderElementInput,
  nodes: RComponentSFC_IR_Node[],
  row: { id: string, index: number, data: Record<string, unknown> },
  column: { key: string, index: number, title: string },
) {
  const { context, h, node } = input
  const value = row.data[column.key]
  const scope = `${context.consumerScope}/table:${node.id}/row:${row.id}/column:${column.key}`
  const cellContext = extendSFCVueRenderContext(context, {
    $row: row,
    $column: column,
    $cell: { value },
    row: row.data,
    value,
  }, context.iteration, scope)

  return renderSFCNodes(h, nodes, cellContext)
}
```

`extendSFCVueRenderContext` сохраняет сессию и `inspectionParentId`.
Узел шаблона, отрисованный через `renderSFCNodes`, сможет зарегистрироваться
с родителем и своим контекстом строки. Если ячейка выводит только строковое
значение средствами Vue, оно доступно через данные таблицы. Для выбора
внутреннего элемента нужны зарегистрированный SFC-узел и его DOM-атрибуты.

Для проверки раскройте **Table → строка → ячейка**. Выберите отрисованный
элемент на странице и сверьте строку, колонку и props в панели. Затем
прокрутите таблицу или смените страницу и повторите выбор. Выключите
инспекцию компонентов и убедитесь, что рендер продолжает работать.
