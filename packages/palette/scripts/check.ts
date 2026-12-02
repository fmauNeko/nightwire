import { readFileSync } from 'node:fs'
import { colorNames, flavorNames, palette } from '../src/palette.ts'
import { evaluatePalette } from './gate.ts'
import type { Palette } from './gate.ts'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isPalette(input: unknown): input is Palette {
  return (
    isRecord(input) &&
    flavorNames.every((flavor) => {
      const colors = input[flavor]
      return (
        isRecord(colors) &&
        colorNames.every((name) => {
          const value = colors[name]
          return typeof value === 'string' && /^#[\da-f]{6}$/i.test(value)
        })
      )
    })
  )
}

const input: unknown = process.argv.includes('--stdin')
  ? JSON.parse(readFileSync(0, 'utf8'))
  : palette
if (!isPalette(input))
  throw new TypeError('Expected four flavors with 24 six-digit hex colors each')

const { failures, advisories, rows } = evaluatePalette(input)
for (const flavor of flavorNames) {
  console.log(`\n${flavor}\nname         hex      WCAG/base  APCA Lc`)
  for (const { name, hex, ratio, lc } of rows.filter((row) => row.flavor === flavor)) {
    console.log(
      `${name.padEnd(12)} ${hex} ${ratio.toFixed(2).padStart(9)} ${lc.toFixed(1).padStart(8)}`,
    )
  }
}
const line = (f: { flavor: string; rule: string; pair: string; actual: number; minimum: number }) =>
  `  ${f.flavor.padEnd(9)} ${f.rule.padEnd(18)} ${f.pair.padEnd(36)} ${f.actual.toFixed(3)} (min ${f.minimum})`
console.log(`\nadvisories (${advisories.length}):\n${advisories.map(line).join('\n') || '  none'}`)
if (failures.length) {
  console.error(`FAIL: ${failures.length} finding(s)\n${failures.map(line).join('\n')}`)
  process.exitCode = 1
} else {
  console.log('PASS: every contrast, distance and identity rule holds in all four flavors')
}
