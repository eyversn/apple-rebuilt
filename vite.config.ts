import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH=/apple-rebuilt/ when building for GitHub Pages; "/" locally.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
