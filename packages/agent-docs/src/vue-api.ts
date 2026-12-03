/* Vue component exports and their API (props, events, slots) read with vue-component-meta. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { createChecker } from 'vue-component-meta'
import { cell, code, firstSentence, table } from './markdown.ts'

export interface PropDoc {
  readonly name: string
  readonly type: string
  readonly default?: string
  readonly required: boolean
  readonly description: string
}

export interface EventDoc {
  readonly name: string
  readonly type: string
  readonly description: string
}

export interface SlotDoc {
  readonly name: string
  readonly type: string
  readonly description: string
}

export interface ComponentApi {
  readonly name: string
  /** Source file relative to the package's src directory. */
  readonly source: string
  readonly props: readonly PropDoc[]
  readonly events: readonly EventDoc[]
  readonly slots: readonly SlotDoc[]
}

/** Every component exported from `src/index.ts`: export name -> absolute .vue path. */
export function collectVueExports(srcDir: string): Map<string, string> {
  const found = new Map<string, string>()
  const visit = (file: string): void => {
    const source = readFileSync(file, 'utf8')
    for (const match of source.matchAll(/export\s*(\*|\{[^}]*\})\s*from\s*'([^']+)'/g)) {
      const clause = match[1] ?? ''
      const spec = match[2] ?? ''
      const target = path.resolve(path.dirname(file), spec)
      if (spec.endsWith('.vue')) {
        for (const part of clause.replace(/[{}]/g, '').split(',')) {
          const name = /^\s*default\s+as\s+(\w+)\s*$/.exec(part)?.[1]
          if (name !== undefined) found.set(name, target)
        }
      } else if (clause === '*' && spec.startsWith('.')) {
        visit(target.replace(/\.js$/, '.ts'))
      }
    }
  }
  visit(path.join(srcDir, 'index.ts'))
  return found
}

const oneLine = (text: string): string =>
  text
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** Reads the API of every export with a single checker (its first query is the slow one). */
export function readComponentApis(
  packageDir: string,
  exports: ReadonlyMap<string, string>,
): Map<string, ComponentApi> {
  const checker = createChecker(path.join(packageDir, 'tsconfig.build.json'), { schema: false })
  const srcDir = path.join(packageDir, 'src')
  const byFile = new Map<string, Omit<ComponentApi, 'name'>>()
  const apis = new Map<string, ComponentApi>()
  for (const [name, file] of [...exports].sort(([a], [b]) => a.localeCompare(b))) {
    let api = byFile.get(file)
    if (api === undefined) {
      const meta = checker.getComponentMeta(file)
      api = {
        source: path.relative(srcDir, file).split(path.sep).join('/'),
        props: meta.props
          .filter((prop) => !prop.global)
          .map((prop) => ({
            name: prop.name,
            type: prop.required ? prop.type : prop.type.replace(/ \| undefined$/, ''),
            ...(prop.default === undefined ? {} : { default: prop.default }),
            required: prop.required,
            description: oneLine(prop.description),
          })),
        events: meta.events.map((event) => ({
          name: event.name,
          type: event.type,
          description: oneLine(event.description),
        })),
        slots: meta.slots.map((slot) => ({
          name: slot.name,
          type: slot.type,
          description: oneLine(slot.description),
        })),
      }
      byFile.set(file, api)
    }
    apis.set(name, { name, ...api })
  }
  return apis
}

/** The `## API` section of a component file: one subsection per component, root first. */
export function renderApi(
  names: readonly string[],
  apis: ReadonlyMap<string, ComponentApi>,
  sameAs: ReadonlyMap<string, readonly string[]>,
): string {
  const parts = names.map((name) => {
    const api = apis.get(name)
    if (api === undefined) throw new Error(`no API for ${name}`)
    const lines = [`### ${name}`]
    const twins = sameAs.get(name) ?? []
    if (twins.length > 0) {
      lines.push(`Same component as ${twins.map(code).join(', ')}.`)
    }
    if (api.props.length > 0) {
      lines.push(
        table(
          ['Prop', 'Type', 'Default', 'Description'],
          api.props.map((prop) => [
            code(prop.name),
            code(prop.type),
            prop.required ? 'required' : prop.default === undefined ? '' : code(prop.default),
            cell(firstSentence(prop.description)),
          ]),
        ),
      )
    }
    if (api.events.length > 0) {
      lines.push(
        table(
          ['Event', 'Payload', 'Description'],
          api.events.map((event) => [
            code(event.name),
            code(event.type),
            cell(firstSentence(event.description)),
          ]),
        ),
      )
    }
    if (api.slots.length > 0) {
      lines.push(
        table(
          ['Slot', 'Props'],
          api.slots.map((slot) => [code(slot.name), slot.type === '{}' ? '' : code(slot.type)]),
        ),
      )
    }
    if (api.props.length + api.events.length + api.slots.length === 0) {
      lines.push('No props, events or slots of its own.')
    }
    return lines.join('\n\n')
  })
  return `## API\n\nGenerated from the component sources. Every component also takes \`class\`, \`style\` and the other attributes Vue falls through.\n\n${parts.join('\n\n')}`
}
