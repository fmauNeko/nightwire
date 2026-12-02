import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'dev',
  base: './',
  plugins: [vue(), tailwindcss()],
  build: {
    outDir: '../.showcase-dist',
    emptyOutDir: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'reka', test: /[\\/]node_modules[\\/]reka-ui[\\/]/ }],
        },
      },
    },
  },
})
