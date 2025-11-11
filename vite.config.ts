import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'DirectusAuthComponents',
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`
    },
    rollupOptions: {
      external: [
        'vue',
        '@vueuse/core',
        'vee-validate',
        'zod',
        '@vee-validate/zod',
        'gsap',
        'vue-sonner',
        'nuxt'
      ],
      output: {
        globals: {
          vue: 'Vue',
          '@vueuse/core': 'VueUse',
          'vee-validate': 'VeeValidate',
          'zod': 'Zod',
          'gsap': 'gsap',
          'vue-sonner': 'VueSonner'
        }
      }
    }
  }
})