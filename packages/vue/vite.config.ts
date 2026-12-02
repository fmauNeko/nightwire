import { readFileSync } from 'node:fs'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import manifest from './package.json' with { type: 'json' }

const external = [...Object.keys(manifest.dependencies), ...Object.keys(manifest.peerDependencies)]

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'nightwire-tailwind-entry',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'tailwind.css',
          source: readFileSync(new URL('./tailwind.css', import.meta.url), 'utf8'),
        })
      },
    },
  ],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index' },
    minify: false,
    rolldownOptions: {
      external: (id) => external.some((name) => id === name || id.startsWith(`${name}/`)),
    },
  },
})
