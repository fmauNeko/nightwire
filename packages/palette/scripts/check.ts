import { palette } from '../src/palette.ts'
import { evaluatePalette } from './gate.ts'

const { failures, advisories } = evaluatePalette(palette)
const line = (f: { flavor: string; rule: string; pair: string; actual: number; minimum: number }) =>
  `  ${f.flavor.padEnd(9)} ${f.rule.padEnd(18)} ${f.pair.padEnd(36)} ${f.actual.toFixed(3)} (min ${f.minimum})`
if (advisories.length) console.log(`advisories (${advisories.length}):\n${advisories.map(line).join('\n')}`)
if (failures.length) {
  console.error(`FAIL: ${failures.length} finding(s)\n${failures.map(line).join('\n')}`)
  process.exit(1)
}
console.log('PASS: every contrast, distance and identity rule holds in all four flavors')
