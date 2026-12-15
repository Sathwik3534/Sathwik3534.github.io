import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages base path.
// This repo is a user site (<username>.github.io), served from the domain
// root, so base is '/'. If you deploy from any other repo name instead, set
// base to '/<repo>/' (for example '/portfolio/'), and update the absolute
// URLs in index.html and public/404.html to match.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
