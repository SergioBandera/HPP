import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backendUrl = env.VERIFACTU_BACKEND_URL || 'http://localhost:3001'
  const backend = new URL(backendUrl)
  const localHosts = ['localhost', '127.0.0.1', '[::1]']

  if (backend.protocol !== 'http:' || !localHosts.includes(backend.hostname)) {
    throw new Error('VERIFACTU_BACKEND_URL debe apuntar a un backend HTTP local.')
  }

  const apiKey = env.VERIFACTU_API_KEY

  return {
    plugins: [react()],
    server: {
      port: 3000,
      proxy: {
        '/api/verifactu': {
          target: backendUrl,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/verifactu/, '/invoices'),
          configure: (proxy) => {
            if (!apiKey) {
              console.warn(
                'VERIFACTU_API_KEY no está configurada en .env.local; las llamadas VeriFactu recibirán 401.',
              )
              return
            }
            proxy.on('proxyReq', (proxyReq) => {
              proxyReq.setHeader('x-verifactu-api-key', apiKey)
            })
          },
        },
        '/api': {
          target: backendUrl,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
})
