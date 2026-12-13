import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para poder alojarlo en cualquier carpeta (Netlify, GitHub Pages, etc.)
export default defineConfig({ plugins: [react()], base: './' })
