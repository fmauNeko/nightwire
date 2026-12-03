import { copyFile, mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, isAbsolute, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { bundleAsync, Features } from 'lightningcss'

const require = createRequire(import.meta.url)
const root = fileURLToPath(new URL('../', import.meta.url))
const src = (file: string) => resolve(root, 'src', file)
const dist = (file: string) => resolve(root, 'dist', file)

const LAYER_ORDER = '@layer theme, base, components, utilities;'
/* lightningcss 1.33 removes a leading `@layer a, b;` statement: it sorts the layer blocks into
   that order instead and re-emits only the names that have no block. The full bundle keeps its
   order that way but no longer states it, and a split file has no statement to begin with:
   base.css carries the base layer and the .nw-text-* utilities, so loading it before
   components.css would introduce `utilities` ahead of `components`. Every output with layers
   therefore drops the partial statements and gets the canonical one prepended. */
const LAYER_STATEMENT = /^@layer\s+[\w.-]+(?:\s*,\s*[\w.-]+)*\s*;\s*$/gm
const FONT_PACKAGES = ['space-grotesk', 'inter', 'martian-mono']
const ENTRIES = {
  nyxwire: 'index',
  tokens: 'tokens',
  fonts: 'fonts',
  base: 'base',
  components: 'components/index',
  utilities: 'utilities',
}

// A test run or a second build can read dist while this one writes it, so every file lands
// through a rename and is never seen half-written.
const emit = async (file: string, write: (scratch: string) => Promise<void>) => {
  const scratch = dist(`${file}.${process.pid}.tmp`)
  await write(scratch)
  await rename(scratch, dist(file))
}

await mkdir(dist('fonts'), { recursive: true })
const fontFiles = [
  ...(await readFile(src('fonts.css'), 'utf8')).matchAll(/url\(['"]?\.\/fonts\/([^)'"\s]+)/g),
].map((match) => match[1] ?? '')
await Promise.all(
  fontFiles.map((file) => {
    const family = FONT_PACKAGES.find((name) => file.startsWith(`${name}-`))
    if (!family) throw new Error(`No font package ships ${file}`)
    const source = require.resolve(`@fontsource-variable/${family}/files/${file}`)
    return emit(`fonts/${file}`, (scratch) => copyFile(source, scratch))
  }),
)
// The fonts are under the SIL Open Font License, whose text has to travel with every copy of them.
await Promise.all(
  FONT_PACKAGES.map((family) => {
    const file = fontFiles.find((name) => name.startsWith(`${family}-`))
    if (!file) throw new Error(`fonts.css uses no ${family} file`)
    const files = dirname(require.resolve(`@fontsource-variable/${family}/files/${file}`))
    return emit(`fonts/${family}-OFL.txt`, (scratch) =>
      copyFile(resolve(files, '../LICENSE'), scratch),
    )
  }),
)

await Promise.all(
  Object.entries(ENTRIES).map(async ([output, input]) => {
    const { code } = await bundleAsync({
      filename: src(`${input}.css`),
      targets: {
        chrome: 111 << 16,
        firefox: 128 << 16,
        safari: (16 << 16) | (4 << 8),
        ios_saf: (16 << 16) | (4 << 8),
      },
      // Nothing here uses light-dark(); without this every color-scheme declaration grows two
      // polyfill custom properties.
      exclude: Features.LightDark,
      resolver: {
        resolve: (specifier, from) =>
          specifier.startsWith('.') || isAbsolute(specifier)
            ? resolve(dirname(from), specifier)
            : require.resolve(specifier),
        read: (file) => readFile(file, 'utf8'),
      },
    })
    const body = code.toString().replace(LAYER_STATEMENT, '')
    const css = body.includes('@layer') ? `${LAYER_ORDER}\n${body}` : body
    if (/^\s*@import\b/m.test(css)) throw new Error(`Unresolved @import left in dist/${output}.css`)
    await emit(`${output}.css`, (scratch) => writeFile(scratch, css))
  }),
)
console.log(`built ${Object.keys(ENTRIES).length} stylesheets and ${fontFiles.length} font files`)
