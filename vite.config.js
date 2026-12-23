import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run dev` bila backend ya ndani: maudhui husomwa kutoka tovuti halisi, lakini hakuna kinachotumwa huko.
// Ukiwa na backend ya ndani, weka VITE_API_URL=http://localhost:8000 kwenye .env (proxy hii haitumiki).
const liveContentReadOnly = {
  target: 'https://kkkt.oweru.com',
  changeOrigin: true,
  bypass(req, res) {
    if (req.method === 'GET' || req.method === 'HEAD') return
    res.writeHead(403, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ message: 'Toleo la majaribio: fomu hazitumwi.' }))
    return req.url
  },
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': liveContentReadOnly } },
})
