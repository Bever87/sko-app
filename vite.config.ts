import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' keeps asset paths relative, so the build works under
// GitHub Pages' /sko-app/ sub-path as well as at a root domain.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: true },
})
