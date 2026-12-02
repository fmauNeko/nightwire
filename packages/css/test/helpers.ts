import { readFileSync } from 'node:fs'

/** A built stylesheet from dist/. Run the build first: every test asserts the built output. */
export const read = (file: string) =>
  readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')

export type Rule = {
  /** Selector list as lightningcss prints it: `.a, .b`, pseudo-elements with a single colon. */
  readonly selector: string
  readonly declarations: Readonly<Record<string, string>>
  /** Wrapping at-rules, outermost first: `@layer utilities`, `@media (forced-colors: active)`. */
  readonly context: readonly string[]
}

const WRAPPER = /^@(layer|media|supports|container|keyframes|starting-style)\b/

/** Every rule of a stylesheet as a flat list. At-rules with declarations, such as `@font-face`
	and `@property --x`, are rules too; a keyframe step is a rule inside `@keyframes name`. */
export function rules(css: string): Rule[] {
  const list: Rule[] = []
  const context: string[] = []
  const wrappers: boolean[] = []
  let current: {
    selector: string
    declarations: Record<string, string>
    context: string[]
  } | null = null
  let buffer = ''
  let parens = 0
  const declare = () => {
    const at = buffer.indexOf(':')
    if (current && at > 0)
      current.declarations[buffer.slice(0, at).trim()] = buffer
        .slice(at + 1)
        .replace(/\s+/g, ' ')
        .trim()
    buffer = ''
  }
  for (const char of css) {
    if (char === '(') parens++
    else if (char === ')') parens--
    if (parens > 0 || !'{};'.includes(char)) buffer += char
    else if (char === ';') declare()
    else if (char === '}') {
      declare()
      if (wrappers.pop()) context.pop()
      else current = null
    } else {
      const prelude = buffer.replace(/\s+/g, ' ').trim()
      buffer = ''
      wrappers.push(WRAPPER.test(prelude))
      if (WRAPPER.test(prelude)) context.push(prelude)
      else list.push((current = { selector: prelude, declarations: {}, context: [...context] }))
    }
  }
  return list
}

/** The rule with exactly this selector list. Write pseudo-elements either way: `::before` and
	`:before` both match. lightningcss splits a list holding vendor pseudo-elements into one rule
	per selector, so rules sharing the selector and at-rule context are merged, later ones winning. */
export function find(list: readonly Rule[], selector: string): Rule | undefined {
  const key = (value: string) => value.replaceAll('::', ':')
  const matches = list.filter((rule) => key(rule.selector) === key(selector))
  const first = matches[0]
  if (!first) return undefined
  const same = matches.filter((rule) => rule.context.join() === first.context.join())
  return { ...first, declarations: Object.assign({}, ...same.map((rule) => rule.declarations)) }
}

/** Every `nw-*` class name that appears in a selector. */
export const classNames = (list: readonly Rule[]) => [
  ...new Set(
    list.flatMap((rule) => [...rule.selector.matchAll(/\.(nw-[\w-]+)/g)].map((match) => match[1])),
  ),
]

/** Custom properties the theme layer puts on an element with these data attributes. The matching
	selectors all have the same specificity, so the last one in source order wins, as it does in a
	browser. */
export function cascade(list: readonly Rule[], scope: { flavor?: string; accent?: string } = {}) {
  const matching = new Set([':root'])
  if (scope.flavor) matching.add('[data-flavor]').add(`[data-flavor="${scope.flavor}"]`)
  if (scope.accent) matching.add('[data-accent]').add(`[data-accent="${scope.accent}"]`)
  const vars: Record<string, string> = {}
  for (const rule of list) {
    if (rule.context.join() !== '@layer theme') continue
    if (!rule.selector.split(', ').some((selector) => matching.has(selector))) continue
    for (const [name, value] of Object.entries(rule.declarations))
      if (name.startsWith('--')) vars[name] = value
  }
  return vars
}

/** Follows `var(--x)` aliases to the first value that is not a bare reference. */
export function resolve(vars: Readonly<Record<string, string>>, name: string) {
  let value = vars[name]
  for (let hops = 0; value !== undefined && hops < 8; hops++) {
    const alias = /^var\((--[\w-]+)\)$/.exec(value)?.[1]
    if (!alias) return value
    value = vars[alias]
  }
  return value
}
