import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 的项目页在 /<仓库名>/ 子路径下，资源必须用相对路径引用
  base: './',
})
