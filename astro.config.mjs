// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://algorythmlabs.co',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      // During development, pass /api requests to the Worker running on port 8787
      proxy: {
        '/api': 'http://localhost:8787',
      },
    },
  },
})