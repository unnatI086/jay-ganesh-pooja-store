import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Use repo subpath automatically when building on GitHub Actions for GitHub Pages
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/jay-ganesh-pooja-store/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
