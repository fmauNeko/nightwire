import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const cliPackage = require.resolve('@tailwindcss/cli/package.json')
const nodeCompiler = createRequire(cliPackage).resolve('@tailwindcss/node')

type Compiler = {
  compile: (
    css: string,
    options: { base: string; onDependency: (path: string) => void },
  ) => Promise<{ build: (candidates: string[]) => string }>
}

export const packageFile = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
export const cssFile = (path: string) =>
  readFileSync(require.resolve(`@nightwire/css/${path}`), 'utf8')
export const cssSourceFile = (path: string) =>
  readFileSync(new URL(`../../css/src/${path}`, import.meta.url), 'utf8')

export async function compileFixture(candidates: string[]) {
  const compiler: Compiler = await import(pathToFileURL(nodeCompiler).href)
  const result = await compiler.compile(
    '@import "tailwindcss" source(none); @import "./index.css";',
    { base: fileURLToPath(new URL('..', import.meta.url)), onDependency: () => undefined },
  )
  return result.build(candidates)
}
