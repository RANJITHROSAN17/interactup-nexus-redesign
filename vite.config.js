import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isRootPagesRepository = repositoryName?.toLowerCase() === `${process.env.GITHUB_REPOSITORY?.split('/')[0]?.toLowerCase()}.github.io`
const base = process.env.VITE_BASE_PATH || (
  process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isRootPagesRepository
    ? `/${repositoryName}/`
    : '/'
)

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
})
