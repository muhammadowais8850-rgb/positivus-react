import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const pages = ['index', 'about', 'services', 'use-cases', 'pricing', 'blog']

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // relative paths so the build works on localhost and on GitHub Pages (/repo-name/)
  build: { rollupOptions: { input: Object.fromEntries(pages.map(p => [p, `${import.meta.dirname}/${p}.html`])) } },
})
