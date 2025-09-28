// vite.config.ts

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve : {
      alias : {
          '@' : fileURLToPath(new URL(('./src'), import.meta.url)),
          '@assets' : fileURLToPath(new URL(('./src/assets'), import.meta.url)),
          '@components' : fileURLToPath(new URL(('./src/components'), import.meta.url)),
          '@pages' : fileURLToPath(new URL(('./src/pages'), import.meta.url)),
          '@recoil' : fileURLToPath(new URL(('./src/recoil'), import.meta.url)),
          '@types' : fileURLToPath(new URL(('./src/types'), import.meta.url)),
          '@apis' : fileURLToPath(new URL(('./src/apis'), import.meta.url)),
      },
  },
  // scss 전역 사용
  css : {
    preprocessorOptions : {
      scss : {
        // 경로를 @ 별칭으로 수정하고, 세미콜론을 추가합니다.
        additionalData : '@use "@assets/styles/main";'
      },
    },
  },
})