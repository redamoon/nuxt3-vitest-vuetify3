import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import path from 'node:path'
import vuetify from 'vite-plugin-vuetify'

const rootDir = import.meta.dirname

export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue'],
    }),
    Components({
      dirs: ['components'],
    }),
    vuetify({
      autoImport: true,
    }),
  ],
  resolve: {
    alias: {
      '~': path.resolve(rootDir, './'),
    },
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    server: {
      deps: {
        inline: ['vuetify'],
      },
    },
    setupFiles: path.resolve(rootDir, './test/setup.ts'),
  },
})