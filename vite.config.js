import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Fix for GitHub Pages (serving the app from a sub-path like /repo-name/)
  // so asset URLs resolve correctly.
  base: './',
  plugins: [react()],
})

