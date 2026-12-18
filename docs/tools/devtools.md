---
description: "Endge DevTools в локальных приложениях: подключение к Vite, диагностика Composition, просмотр строк и ячеек Table."
---

# Endge DevTools

Endge DevTools показывает запущенные Composition, значения Store, входы и
выходы Query и props экземпляров Component SFC. Для инспекции строк и ячеек
используйте `@endge/devtools@0.2.0-dev.14` с
`@endge/ui-vue@3.6.0-dev.107` и Chrome-расширение из того же релиза DevTools.

## Подключить к локальному приложению

Добавьте `@endge/devtools` в devDependencies. В существующем Vite-конфиге
добавьте плагин в массив `plugins` для команды `serve`.

```ts
import { endgeDevtools } from '@endge/devtools/vite'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  plugins: [command === 'serve' && endgeDevtools()],
}))
```

Плагин использует существующий экземпляр Endge приложения. Клиент
подключается к локальному Vite-серверу и отсутствует в сборке `vite build`.
Скачайте ZIP расширения из GitHub Release, распакуйте его и загрузите папку
через **Load unpacked** в `chrome://extensions`. После установки или
обновления расширения перезагрузите страницу локального приложения.
[Релизы Endge DevTools](https://github.com/endge-lab/devtools/releases)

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
