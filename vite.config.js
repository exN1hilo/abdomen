import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the custom domain https://abdomen.codes/ (see public/CNAME).
export default defineConfig({
  plugins: [react()],
  base: '/',
})
