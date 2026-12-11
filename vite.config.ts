import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is set for GitHub Pages project sites; override with VITE_BASE if hosting elsewhere.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
