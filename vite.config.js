import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: {
    proxy: {
      '/preview-api': {
        target: 'https://api.kbmleague.my.id', changeOrigin: true,
        rewrite: value => value.replace(/^\/preview-api/, '/api'),
        configure(proxy) {
          proxy.on('proxyReq', proxyReq => {
            proxyReq.removeHeader('authorization');
            proxyReq.removeHeader('cookie');
          });
        },
        bypass(req, res) {
          if (req.method !== 'GET') { res.writeHead(405); res.end('Read-only preview'); return false; }
        },
      },
    },
  },
  // The custom domain serves the application from the domain root.
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
