import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    /** 🔥 OBLIGATOIRE pour GitHub Pages */
    base: '/baya-olive-oil/',

    plugins: [react()],

    server: {
      port: 3000,
      host: true, // équivalent moderne de 0.0.0.0
    },

    define: {
      'process.env': {
        GEMINI_API_KEY: env.GEMINI_API_KEY
      }
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
  }
})
