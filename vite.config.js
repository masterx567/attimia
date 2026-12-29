import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Percorso base del sito: GitHub Pages pubblica il progetto in una sottocartella
  base: '/attimia/',
  plugins: [react()],
})
