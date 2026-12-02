import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

const configuredHosts = (process.env.PORTFOLIO_PREVIEW_HOST ?? '').split(',').map(host => host.trim()).filter(Boolean)

export default defineConfig({
  base: './',
  plugins: [react(), tailwind()],
  server: { host: '0.0.0.0' },
  preview: { host: '0.0.0.0', port: 3000, strictPort: true, allowedHosts: configuredHosts },
})
