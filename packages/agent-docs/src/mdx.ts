/* MDX to plain Markdown for the docs pages of apps/docs. A small tokenizer turns the uppercase JSX
   elements into a tree (fenced and inline code stay opaque), then each element renders to its
   Markdown equivalent. Unknown elements throw, so a new docs construct cannot leak through. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { dedent, fence, routeUrl, tidy, trimBlankLines } from './markdown.ts'

export type AttrValue = string | true | { readonly expr: string }
export type Attrs = Readonly<Record<string, AttrValue>>

interface TextNode {
  readonly kind: 'text'
  readonly text: string
}
interface FenceNode {
  readonly kind: 'fence'
  readonly text: string
}
interface ElementNode {
  readonly kind: 'element'
  readonly name: string
  readonly attrs: Attrs
  readonly indent: string
  readonly children: Node[]
}
type Node = TextNode | FenceNode | ElementNode

export interface WidgetContext {
  /** Page id of the page being converted, such as 'foundations/palette'. */
  readonly route: string
  /** Resolves an attribute to its string value. */
  readonly attr: (name: string) => string | undefined
}

/** Renders a data component (PaletteTable, TokenTable, ...) to Markdown; undefined links to the site. */
export type WidgetRenderer = (name: string, context: WidgetContext) => string | undefined

export interface ConvertOptions {
  /** Absolute path of the .mdx file, used to resolve `?raw` imports. */
  readonly file: string
  /** Page id, such as 'vue/overlays'. */
  readonly route: string
  readonly widgets?: WidgetRenderer
  readonly readFile?: (file: string) => string
}

export interface ConvertedPage {
  readonly title: string
  readonly description: string
  /** Markdown body without the title, headings at their source levels. */
  readonly body: string
}

/** Starlight components rendered as Markdown structure. */
const STARLIGHT = new Set([
  'Aside',
  'Badge',
  'Card',
  'CardGrid',
  'Code',
  'FileTree',
  'Icon',
  'LinkButton',
  'LinkCard',
  'Steps',
  'TabItem',
  'Tabs',
])

/** Elements that always start a block of their own. */
const BLOCK = new Set([
  'Aside',
  'Card',
  'CardGrid',
  'Code',
  'CssDemo',
  'Demo',
  'FileTree',
  'Steps',
  'TabItem',
  'Tabs',
])

export class MdxConversionError extends Error {
  override name = 'MdxConversionError'
}

export function parseFrontmatter(source: string): {
  data: Record<string, string>
  body: string
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source)
  if (match === null) return { data: {}, body: source }
  const data: Record<string, string> = {}
  for (const line of (match[1] ?? '').split(/\r?\n/)) {
    const entry = /^([A-Za-z][\w-]*):[ \t]*(.*)$/.exec(line)
    if (entry === null) continue
    const value = (entry[2] ?? '').trim()
    data[entry[1] ?? ''] = /^(['"]).*\1$/.test(value) ? value.slice(1, -1) : value
  }
  return { data, body: source.slice(match[0].length) }
}

interface Module {
  /** Local name -> import specifier. */
  readonly imports: Map<string, string>
  /** Values of `export const` declarations. */
  readonly exports: Map<string, unknown>
  readonly body: string
}

/** Removes top-level import and export statements outside fenced code, evaluating the exports. */
function extractModule(body: string, file: string): Module {
  const imports = new Map<string, string>()
  const exports = new Map<string, unknown>()
  const kept: string[] = []
  const lines = body.split('\n')
  let marker: string | undefined
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index] ?? ''
    const fenceMatch = /^[ \t]*(`{3,}|~{3,})/.exec(line)
    if (marker !== undefined) {
      if (fenceMatch?.[1] !== undefined && fenceMatch[1][0] === marker[0]) marker = undefined
      kept.push(line)
      continue
    }
    if (fenceMatch?.[1] !== undefined) {
      marker = fenceMatch[1]
      kept.push(line)
      continue
    }
    if (/^import[\s{]/.test(line)) {
      let statement = line
      while (!/from\s*['"][^'"]+['"]|^import\s*['"]/.test(statement) && index + 1 < lines.length) {
        statement += `\n${lines[++index] ?? ''}`
      }
      const spec = /['"]([^'"]+)['"][^'"]*$/.exec(statement)?.[1]
      const clause = /^import\s+(?:type\s+)?([\s\S]*?)\s+from\s/.exec(statement)?.[1]
      if (spec !== undefined && clause !== undefined && !/^import\s+type\s/.test(statement)) {
        for (const part of clause.split(/[{},]/)) {
          const name = part.trim()
          if (name === '') continue
          const local = /(?:\S+\s+as\s+)?(\w+)$/.exec(name)?.[1]
          if (local !== undefined) imports.set(local, spec)
        }
      }
      continue
    }
    if (/^export\s/.test(line)) {
      const declaration = /^export\s+const\s+(\w+)\s*=\s*/.exec(line)
      if (declaration === null) {
        throw new MdxConversionError(`${file}: unsupported export: ${line}`)
      }
      let source = line.slice(declaration[0].length)
      while (!isComplete(source) && index + 1 < lines.length) source += `\n${lines[++index] ?? ''}`
      exports.set(declaration[1] ?? '', evaluate(source, exports, file))
      continue
    }
    kept.push(line)
  }
  return { imports, exports, body: kept.join('\n') }
}

/** Whether a JavaScript expression has balanced brackets and closed strings. */
function isComplete(source: string): boolean {
  let depth = 0
  let quote: string | undefined
  for (let index = 0; index < source.length; index++) {
    const char = source[index]
    if (quote !== undefined) {
      if (char === '\\') index++
      else if (char === quote) quote = undefined
      continue
    }
    if (char === '"' || char === "'" || char === '`') quote = char
    else if (char === '{' || char === '[' || char === '(') depth++
    else if (char === '}' || char === ']' || char === ')') depth--
  }
  return quote === undefined && depth === 0
}

function evaluate(expression: string, scope: ReadonlyMap<string, unknown>, file: string): unknown {
  try {
    const names = [...scope.keys()]
    // The docs are this repository's own source: evaluating their literals is safe.
    return new Function(...names, `return (${expression.trim().replace(/;$/, '')})`)(
      ...names.map((name) => scope.get(name)),
    )
  } catch (error) {
    throw new MdxConversionError(`${file}: cannot evaluate ${expression.slice(0, 80)}`, {
      cause: error,
    })
  }
}

type Token =
  | TextNode
  | FenceNode
  | {
      readonly kind: 'open'
      readonly name: string
      readonly attrs: Attrs
      readonly selfClosing: boolean
      readonly indent: string
    }
  | { readonly kind: 'close'; readonly name: string }

function tokenize(body: string, module: Module, file: string): Token[] {
  const tokens: Token[] = []
  let text = ''
  let index = 0
  const flush = (): void => {
    if (text !== '') tokens.push({ kind: 'text', text })
    text = ''
  }
  const atLineStart = (): boolean => index === 0 || body[index - 1] === '\n'
  while (index < body.length) {
    if (atLineStart()) {
      const open = /^[ \t]*(`{3,}|~{3,})[^\n]*/.exec(
        body.slice(index, body.indexOf('\n', index) >>> 0),
      )
      if (open?.[1] !== undefined) {
        const marker = open[1]
        let end = body.indexOf('\n', index)
        let closed = false
        while (end !== -1 && !closed) {
          const next = body.indexOf('\n', end + 1)
          const line = body.slice(end + 1, next === -1 ? body.length : next)
          const close = /^[ \t]*(`{3,}|~{3,})[ \t]*$/.exec(line)
          end = next === -1 ? body.length : next
          if (
            close?.[1] !== undefined &&
            close[1][0] === marker[0] &&
            close[1].length >= marker.length
          )
            closed = true
          if (next === -1) break
        }
        flush()
        const stop = end === -1 ? body.length : end
        tokens.push({ kind: 'fence', text: body.slice(index, stop) })
        index = stop
        continue
      }
    }
    const char = body[index] ?? ''
    if (char === '`') {
      const run = /^`+/.exec(body.slice(index))?.[0] ?? '`'
      const close = body.indexOf(run, index + run.length)
      const end = close === -1 ? index + run.length : close + run.length
      text += body.slice(index, end)
      index = end
      continue
    }
    if (char === '{') {
      if (body.startsWith('{/*', index)) {
        const end = body.indexOf('*/}', index)
        if (end === -1) throw new MdxConversionError(`${file}: unclosed comment`)
        index = end + 3
        continue
      }
      const end = matchBrace(body, index)
      const value = evaluate(body.slice(index + 1, end), module.exports, file)
      if (typeof value !== 'string') {
        throw new MdxConversionError(
          `${file}: unsupported expression ${body.slice(index, end + 1)}`,
        )
      }
      text += value
      index = end + 1
      continue
    }
    if (char === '<' && /[A-Z]/.test(body[index + 1] ?? '')) {
      const before = text.slice(text.lastIndexOf('\n') + 1)
      const indent = /^[ \t]*$/.test(before) ? before : ''
      const parsed = parseTag(body, index, file)
      flush()
      tokens.push({ kind: 'open', ...parsed.tag, indent })
      index = parsed.end
      continue
    }
    if (char === '<' && body[index + 1] === '/' && /[A-Z]/.test(body[index + 2] ?? '')) {
      const match = /^<\/([A-Za-z][\w.]*)\s*>/.exec(body.slice(index))
      if (match === null) throw new MdxConversionError(`${file}: malformed closing tag`)
      flush()
      tokens.push({ kind: 'close', name: match[1] ?? '' })
      index += match[0].length
      continue
    }
    text += char
    index++
  }
  flush()
  return tokens
}

/** Index of the brace closing the one at `start`, skipping strings and template literals. */
function matchBrace(source: string, start: number): number {
  let depth = 0
  let quote: string | undefined
  for (let index = start; index < source.length; index++) {
    const char = source[index]
    if (quote !== undefined) {
      if (char === '\\') index++
      else if (char === quote) quote = undefined
      continue
    }
    if (char === '"' || char === "'" || char === '`') quote = char
    else if (char === '{') depth++
    else if (char === '}' && --depth === 0) return index
  }
  throw new MdxConversionError(`unbalanced braces at ${source.slice(start, start + 60)}`)
}

function parseTag(
  source: string,
  start: number,
  file: string,
): { tag: { name: string; attrs: Attrs; selfClosing: boolean }; end: number } {
  const nameMatch = /^<([A-Za-z][\w.]*)/.exec(source.slice(start))
  if (nameMatch === null) throw new MdxConversionError(`${file}: malformed tag`)
  const name = nameMatch[1] ?? ''
  const attrs: Record<string, AttrValue> = {}
  let index = start + nameMatch[0].length
  for (;;) {
    while (/\s/.test(source[index] ?? '')) index++
    if (source.startsWith('/>', index))
      return { tag: { name, attrs, selfClosing: true }, end: index + 2 }
    if (source[index] === '>') return { tag: { name, attrs, selfClosing: false }, end: index + 1 }
    const attr = /^[\w:.-]+/.exec(source.slice(index))?.[0]
    if (attr === undefined)
      throw new MdxConversionError(`${file}: malformed attributes in <${name}>`)
    index += attr.length
    if (source[index] !== '=') {
      attrs[attr] = true
      continue
    }
    index++
    const quote = source[index]
    if (quote === '"' || quote === "'") {
      const end = source.indexOf(quote, index + 1)
      attrs[attr] = source.slice(index + 1, end)
      index = end + 1
    } else if (quote === '{') {
      const end = matchBrace(source, index)
      attrs[attr] = { expr: source.slice(index + 1, end) }
      index = end + 1
    } else throw new MdxConversionError(`${file}: unquoted attribute ${attr} in <${name}>`)
  }
}

function buildTree(tokens: readonly Token[], file: string): Node[] {
  const root: Node[] = []
  const stack: { name: string; children: Node[] }[] = [{ name: '', children: root }]
  for (const token of tokens) {
    const top = stack.at(-1)
    if (top === undefined) throw new MdxConversionError(`${file}: unbalanced tags`)
    if (token.kind === 'text' || token.kind === 'fence') top.children.push(token)
    else if (token.kind === 'open') {
      const element: ElementNode = {
        kind: 'element',
        name: token.name,
        attrs: token.attrs,
        indent: token.indent,
        children: [],
      }
      top.children.push(element)
      if (!token.selfClosing) stack.push({ name: token.name, children: element.children })
    } else {
      if (top.name !== token.name) {
        throw new MdxConversionError(`${file}: </${token.name}> closes <${top.name || 'nothing'}>`)
      }
      stack.pop()
    }
  }
  if (stack.length !== 1)
    throw new MdxConversionError(`${file}: <${stack.at(-1)?.name}> is not closed`)
  return root
}

const ASIDE_LABELS: Readonly<Record<string, string>> = {
  note: 'Note',
  tip: 'Tip',
  caution: 'Caution',
  danger: 'Danger',
}

class Renderer {
  readonly #module: Module
  readonly #options: ConvertOptions
  readonly #title: string

  constructor(module: Module, options: ConvertOptions, title: string) {
    this.#module = module
    this.#options = options
    this.#title = title
  }

  attr(element: ElementNode, name: string): string | undefined {
    const value = element.attrs[name]
    if (value === undefined || value === true) return undefined
    if (typeof value === 'string') return value
    const result = evaluate(value.expr, this.#module.exports, this.#options.file)
    if (typeof result !== 'string') {
      throw new MdxConversionError(`${this.#options.file}: ${name}={${value.expr}} is not a string`)
    }
    return result
  }

  /** Code passed as `code={x}`: an export, an inline literal, or a `?raw` import. */
  codeAttr(element: ElementNode): string {
    const value = element.attrs['code']
    if (value !== undefined && typeof value === 'object') {
      const spec = this.#module.imports.get(value.expr.trim())
      if (spec?.endsWith('?raw')) {
        const target = path.resolve(path.dirname(this.#options.file), spec.slice(0, -'?raw'.length))
        return (this.#options.readFile ?? ((file) => readFileSync(file, 'utf8')))(target)
      }
    }
    const code = this.attr(element, 'code')
    if (code === undefined)
      throw new MdxConversionError(`${this.#options.file}: <${element.name}> needs code`)
    return code
  }

  renderNodes(nodes: readonly Node[]): string {
    let out = ''
    nodes.forEach((node, index) => {
      if (node.kind !== 'element') {
        out += node.text
        return
      }
      const rendered = this.renderElement(node, nodes, index)
      const indented = rendered.replace(/\n(?=[^\n])/g, `\n${node.indent}`)
      out +=
        BLOCK.has(node.name) || isWidgetBlock(rendered) ? `\n${node.indent}${indented}\n` : indented
    })
    return out
  }

  content(element: ElementNode): string {
    return trimBlankLines(dedent(this.renderNodes(element.children)))
  }

  renderElement(element: ElementNode, siblings: readonly Node[], index: number): string {
    const { name } = element
    const file = this.#options.file
    switch (name) {
      case 'Tabs':
      case 'Steps':
      case 'CardGrid':
      case 'FileTree':
        return this.content(element)
      case 'TabItem':
        return `#### ${this.attr(element, 'label') ?? ''}\n\n${this.content(element)}`
      case 'Aside': {
        const type = this.attr(element, 'type') ?? 'note'
        const title = this.attr(element, 'title')
        const label = `${ASIDE_LABELS[type] ?? 'Note'}${title === undefined ? '' : `: ${title}`}`
        const body = this.content(element)
          .split('\n')
          .map((line) => (line === '' ? '>' : `> ${line}`))
          .join('\n')
        return `> **${label}**\n>\n${body}`
      }
      case 'Card': {
        const content = this.content(element)
        return `**${this.attr(element, 'title') ?? ''}**${content === '' ? '' : `\n\n${content}`}`
      }
      case 'LinkCard': {
        const description = this.attr(element, 'description')
        const link = `[${this.attr(element, 'title') ?? ''}](${this.attr(element, 'href') ?? ''})`
        return `- ${link}${description === undefined ? '' : `: ${description}`}`
      }
      case 'LinkButton':
        return `[${this.renderNodes(element.children).trim()}](${this.attr(element, 'href') ?? ''})`
      case 'Badge':
        return `**${this.attr(element, 'text') ?? ''}**`
      case 'Icon': {
        const label = this.attr(element, 'label')
        return `(${label ?? this.attr(element, 'name') ?? ''} icon)`
      }
      case 'Code': {
        const lang = this.attr(element, 'lang') ?? ''
        const title = this.attr(element, 'title')
        return fence(
          this.codeAttr(element),
          `${lang}${title === undefined ? '' : ` title="${title}"`}`,
        )
      }
      case 'CssDemo': {
        const title = this.attr(element, 'title')
        return fence(
          this.codeAttr(element).trim(),
          `html${title === undefined ? '' : ` title="${title}"`}`,
        )
      }
      case 'Demo': {
        const isIsland = element.children.some((child) => child.kind === 'element')
        if (!isIsland) return fence(this.content(element), 'html')
        return listingFollows(siblings, index) ? '' : this.liveDemoLink()
      }
      default: {
        if (STARLIGHT.has(name)) throw new MdxConversionError(`${file}: unhandled <${name}>`)
        const spec = this.#module.imports.get(name)
        if (spec === undefined) {
          throw new MdxConversionError(`${file}: <${name}> is neither imported nor known`)
        }
        const rendered = this.#options.widgets?.(name, {
          route: this.#options.route,
          attr: (attr) => this.attr(element, attr),
        })
        if (rendered !== undefined) return rendered
        return listingFollows(siblings, index) ? '' : this.liveDemoLink()
      }
    }
  }

  liveDemoLink(): string {
    return `\n_Live example: [${this.#title}](${routeUrl(this.#options.route)})._\n`
  }
}

/** Data widgets render tables, which must stand as their own block. */
function isWidgetBlock(rendered: string): boolean {
  return rendered.startsWith('|') || rendered.startsWith('\n')
}

/** Whether the next non-blank sibling is a code listing (a `<Code>` element or a fenced block). */
function listingFollows(siblings: readonly Node[], index: number): boolean {
  for (const next of siblings.slice(index + 1)) {
    if (next.kind === 'text' && next.text.trim() === '') continue
    return next.kind === 'fence' || (next.kind === 'element' && next.name === 'Code')
  }
  return false
}

/** Converts one docs page from MDX to Markdown. */
export function convertMdx(source: string, options: ConvertOptions): ConvertedPage {
  const { data, body } = parseFrontmatter(source.replace(/\r\n/g, '\n'))
  const module = extractModule(body, options.file)
  const tree = buildTree(tokenize(module.body, module, options.file), options.file)
  const title = data['title'] ?? ''
  const renderer = new Renderer(module, options, title)
  // Page-local anchors become route links, so the generator can resolve them like any other.
  const markdown = renderer
    .renderNodes(tree)
    .replace(/\]\(#([^)\s]+)\)/g, (_, anchor: string) => `](/${pageId(options.route)}#${anchor})`)
  return { title, description: data['description'] ?? '', body: tidy(markdown) }
}

/** URL path of a page id without the leading slash: 'vue/index' -> 'vue/', 'index' -> ''. */
function pageId(route: string): string {
  return route === 'index' ? '' : `${route.replace(/\/?index$/, '')}/`
}
