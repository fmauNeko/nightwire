import { cpSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const fontsStylesheet = fileURLToPath(import.meta.resolve('@nightwire/css/fonts.css'))
const destination = fileURLToPath(new URL('./fonts', import.meta.url))
mkdirSync(destination, { recursive: true })
cpSync(resolve(dirname(fontsStylesheet), 'fonts'), destination, { recursive: true })
