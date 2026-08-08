import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Caminho relativo: assim o protótipo abre direto do arquivo, sem servidor,
  // que é como ele vai mostrar pra alguém no celular.
  base: './',
  server: { host: true },
})
