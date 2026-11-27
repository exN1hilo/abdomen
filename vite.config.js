import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site is served from https://<username>.github.io/abdomen/
// so all assets must be prefixed with the repository name.
export default defineConfig({
  plugins: [react()],
  base: '/abdomen/',
})
