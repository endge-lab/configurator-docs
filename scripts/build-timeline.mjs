/** Снимок для сайта и MCP из того же npm-архива, который устанавливает Configurator. */
import { Buffer } from 'node:buffer'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { parse } from 'yaml'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = path.join(root, 'docs/reference/contracts/timeline')
const lock = path.resolve(process.argv[2] ?? path.join(root, '../egorkozelskij-endge-web-configurator/pnpm-lock.yaml'))
const name = '@nova-lab/timeline'
const snapshot = path.join(output, 'snapshot.json')
const saved = existsSync(snapshot) ? JSON.parse(await readFile(snapshot, 'utf8')) : null
const generator = digest(await readFile(fileURLToPath(import.meta.url)))
const standalone = !process.argv[2] && !existsSync(lock)

function digest(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

async function currentSnapshot() {
  if (!saved || saved.generator !== generator || !Object.keys(saved.pages).length) {
    return false
  }
  for (const [file, hash] of Object.entries(saved.pages)) {
    const page = path.join(output, file)
    if (!existsSync(page) || digest(await readFile(page)) !== hash) {
      return false
    }
  }
  return true
}

if (standalone) {
  if (!await currentSnapshot()) {
    throw new Error('Для обновления справочника Timeline укажите путь к pnpm-lock.yaml Configurator.')
  }
  console.log(`Timeline ${saved.version}: автономная сборка по сохранённому справочнику.`)
  process.exit(0)
}

const { packages } = parse(await readFile(lock, 'utf8'))
const keys = Object.keys(packages).filter(key => key.startsWith(`${name}@`))
if (keys.length !== 1) {
  throw new Error(`Ожидалась одна версия ${name} в ${lock}, найдено ${keys.length}.`)
}

const version = keys[0].slice(name.length + 1)
const { integrity } = packages[keys[0]].resolution
if (saved?.version === version && saved.integrity === integrity && await currentSnapshot()) {
  console.log(`Timeline ${version}: справочник совпадает с lockfile Configurator.`)
  process.exit(0)
}

const archive = `https://registry.npmjs.org/${name}/-/timeline-${encodeURIComponent(version)}.tgz`
const response = await fetch(archive, { signal: AbortSignal.timeout(60000) })
if (!response.ok) {
  throw new Error(`Timeline ${version}: npm HTTP ${response.status}`)
}
const bytes = Buffer.from(await response.arrayBuffer())
if (`sha512-${createHash('sha512').update(bytes).digest('base64')}` !== integrity) {
  throw new Error('Архив Timeline не соответствует integrity в lockfile Configurator.')
}

const dir = await mkdtemp(path.join(tmpdir(), 'endge-timeline-'))
try {
  execFileSync('tar', ['-xzf', '-', '-C', dir], { input: bytes })
  const pkg = path.join(dir, 'package')
  const manifest = JSON.parse(await readFile(path.join(pkg, 'package.json'), 'utf8'))
  if (manifest.name !== name || manifest.version !== version) {
    throw new Error('Пакет Timeline не совпадает с lockfile Configurator.')
  }
  const readme = await readFile(path.join(pkg, 'README.md'), 'utf8')
  const pages = reference(pkg, manifest.exports, readme)
  await mkdir(output, { recursive: true })
  for (const [file, text] of pages) {
    await writeFile(path.join(output, `${file}.md`), text)
  }
  const hashes = Object.fromEntries([...pages].map(([file, text]) => [`${file}.md`, digest(text)]))
  await writeFile(snapshot, `${JSON.stringify({ version, integrity, generator, pages: hashes }, null, 2)}\n`)
  console.log(`Timeline ${version}: ${pages.size} страниц.`)
}
finally {
  await rm(dir, { recursive: true, force: true })
}

function topic(symbol) {
  if (/Event|KeyMod|InputEventKind/.test(symbol)) {
    return 'events'
  }
  if (/^Timeline(?:Chart|RootApi|Scene|Viewport|Rendering|Sync)|^timelineSync/.test(symbol)) {
    return 'chart'
  }
  if (/Recipe|Visual|Profile|Render|Primitive|Adornment|Presentation/.test(symbol)) {
    return 'visuals'
  }
  if (/Anchor|Link|Port|Point|Background|Task|Group|Root|Selection|Hit|SelectOp/.test(symbol)) {
    return 'data'
  }
  return 'options'
}

function reference(pkg, exports, readme) {
  const entries = Object.entries(exports).map(([key, value]) => ({
    from: name + key.slice(1),
    file: path.join(pkg, value.types),
  }))
  const program = ts.createProgram(entries.map(entry => entry.file), {
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    noLib: true,
    types: [],
  })
  const checker = program.getTypeChecker()
  const resolve = symbol => symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  const topics = {
    chart: 'Монтаж, методы графика и синхронизация',
    events: 'События и параметры обработчиков',
    data: 'Данные, связи, группы и выделение',
    visuals: 'Рецепты, профили и графика',
    options: 'Настройки, плагины и шкала времени',
    helpers: 'Вспомогательные типы сигнатур',
  }
  const pages = new Map()
  const declarations = new Map()
  const index = [
    'Для приложения начните с [примера на JS и Vue](/guides/timeline). Для документа Component SFC откройте [Timeline в Endge](/agents/timeline).',
    '',
    'В [руководстве пакета](./guide) есть примеры работы с данными, событиями, плагинами и графикой.',
    '',
    'В MCP читайте `reference/contracts/timeline/<имя>.md` через `resources/read`. Якорь после `#` нужен только браузеру. На странице ищите имя символа.',
    '',
    ...Object.entries(topics).map(([id, title]) => `- [${id}.md](./${id}) — ${title}`),
    '',
    `Источник — [npm-архив](${archive}) по lockfile Configurator, \`${integrity}\`.`,
  ]
  for (const { from, file } of entries) {
    const source = program.getSourceFile(file)
    const symbols = checker.getExportsOfModule(checker.getSymbolAtLocation(source))
    index.push('', `## ${from} (${symbols.length})`, '', '| Экспорт | Страница |', '| --- | --- |')
    for (const symbol of symbols.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
      const target = resolve(symbol)
      const id = topic(symbol.name)
      if (!target.declarations?.length) {
        const statement = symbol.declarations[0].parent.parent
        if (!ts.isExportDeclaration(statement) || statement.moduleSpecifier.text.startsWith('.')) {
          throw new Error(`Не найдена декларация ${symbol.name}`)
        }
        index.push(`| \`${symbol.name}\` | \`${statement.getText()}\` |`)
        continue
      }
      declarations.set(target, { id, label: symbol.name, from })
      index.push(`| [\`${symbol.name}\`](./${id}#${symbol.name.toLowerCase()}) | ${id}.md |`)
    }
  }

  // Например, TimelineChart.mount ссылается на локальную функцию через typeof.
  // Обходим только типы, достижимые из публичных сигнатур. Не публикуем весь dist.
  for (const [symbol, item] of declarations) {
    const aliases = new Set()
    function visit(node) {
      if (ts.isIdentifier(node)) {
        const ref = checker.getSymbolAtLocation(node)
        const target = ref && resolve(ref)
        const decl = target?.declarations?.[0]
        if (decl && decl.getSourceFile().fileName.startsWith(pkg + path.sep)
          && (ts.isSourceFile(decl.parent) || ts.isVariableDeclaration(decl))) {
          if (!declarations.has(target)) {
            declarations.set(target, { id: 'helpers', label: target.name })
          }
          if (node.text !== target.name) {
            aliases.add(`\`${node.text}\` → [\`${target.name}\`](./${declarations.get(target).id}#${target.name.toLowerCase()})`)
          }
        }
      }
      ts.forEachChild(node, visit)
    }
    item.code = symbol.declarations.map((decl) => {
      const statement = ts.isVariableDeclaration(decl) ? decl.parent.parent : decl
      visit(statement)
      return statement.getText()
    }).join('\n')
    item.aliases = [...aliases].join(', ')
  }
  const page = (title, description, body) => `---\ndescription: ${JSON.stringify(description)}\n---\n\n# ${title}\n\n\`${name}@${version}\`${title === 'Timeline · Указатель API' ? '' : ' · [Указатель API](./index)'}\n\n${body.trim()}\n`
  for (const [id, title] of Object.entries(topics)) {
    const parts = [id === 'helpers' ? 'Эти имена поясняют сигнатуры. Импортируйте только символы из указателя API.' : 'Импортируйте типы через `import type`. Внутренние имена раскрыты в [пояснениях](./helpers).']
    if (id === 'chart') {
      parts.push('Для `TimelineChart.mount`, `mountInScene` и `linkViewports` см. [сигнатуры функций](./helpers#mount). Методами экземпляра владеют `TimelineChartHandle` и `TimelineRootApi` на этой странице.')
    }
    for (const item of declarations.values()) {
      if (item.id !== id) {
        continue
      }
      parts.push(`## ${item.label}`, item.from ? `Из \`${item.from}\`.` : '', item.aliases, `\`\`\`ts\n${item.code}\n\`\`\``)
    }
    pages.set(id, page(`Timeline · ${title}`, `${name} ${version}. ${title}.`, parts.filter(Boolean).join('\n\n')))
  }
  const start = readme.indexOf('## Contents')
  const end = readme.indexOf('## Complete public API reference')
  if (start < 0 || end <= start) {
    throw new Error('Изменилась структура README Timeline. Проверьте разделы руководства.')
  }
  const guide = readme.slice(start, end).replaceAll('#complete-public-api-reference', './index').replaceAll(`${name}@dev`, `${name}@${version}`)
  pages.set('guide', page('Timeline · Руководство пакета', 'Примеры из README Timeline для TypeScript и JavaScript. Монтаж, данные, плагины, события, синхронизация, отрисовка и очистка.', guide))
  pages.set('index', page('Timeline · Указатель API', `Все публичные экспорты ${name}@${version} по точкам входа. Указатель типов и методов для приложения и пресета Endge.`, index.join('\n')))
  return pages
}
