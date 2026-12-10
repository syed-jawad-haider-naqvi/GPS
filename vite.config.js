import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // Vercel and local builds serve from `/`; GitHub Pages project sites use `/GPS/`.
  base: mode === 'production' && process.env.GITHUB_ACTIONS === 'true' ? '/GPS/' : '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    allowedHosts: ['5088-2400-adc5-1aa-6900-dcf8-61be-f0c1-a8d.ngrok-free.app'],
  },
}))
