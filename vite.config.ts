import adapter from '@sveltejs/adapter-vercel'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      // See https://svelte.dev/docs/kit/adapter-vercel for more options
      adapter: adapter({
        runtime: 'nodejs26.x'
      })
    })
  ]
})
