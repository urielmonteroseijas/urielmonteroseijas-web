import path from "path"
import fs from "fs"
import { exec } from "child_process"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import sourceIdentifierPlugin from 'vite-plugin-source-identifier'

function scanPublicImages(dir: string, baseDir: string): string[] {
  let results: string[] = []
  if (!fs.existsSync(dir)) return results
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results = results.concat(scanPublicImages(fullPath, baseDir))
    } else if (/\.(jpg|jpeg|png|webp|gif|svg|avif)$/i.test(entry.name)) {
      const rel = path.relative(baseDir, fullPath).split(path.sep).join('/')
      results.push('/' + rel)
    }
  }
  return results
}

function readJsonBody(req: any): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = ''
    let size = 0
    let tooLarge = false
    req.on('data', (chunk: Buffer) => {
      size += chunk.length
      if (size > 12 * 1024 * 1024) {
        tooLarge = true
      } else if (!tooLarge) {
        body += chunk.toString('utf8')
      }
    })
    req.on('end', () => {
      if (tooLarge) return reject(new Error('El archivo supera el límite permitido.'))
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function localCmsBackendPlugin(): Plugin {
  return {
    name: 'local-cms-backend',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/cms/')) {
          return next()
        }

        const remoteAddress = req.socket.remoteAddress
        const origin = req.headers.origin
        const host = req.headers.host
        if (!['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(remoteAddress || '') ||
            !/^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host || '') ||
            (origin && origin !== `http://${host}` && origin !== `https://${host}`)) {
          res.statusCode = 403
          res.end('Acceso denegado')
          return
        }

        res.setHeader('Content-Type', 'application/json; charset=utf-8')

        if (req.method === 'POST' && (!origin || !req.headers['content-type']?.toLowerCase().startsWith('application/json'))) {
          res.statusCode = 403
          res.end(JSON.stringify({ ok: false, message: 'Petición no autorizada.' }))
          return
        }

        try {
          if (req.url.startsWith('/api/cms/images') && req.method === 'GET') {
            const publicDir = path.resolve(__dirname, 'public')
            const imagesDir = path.join(publicDir, 'images')
            const images = scanPublicImages(imagesDir, publicDir)
            res.statusCode = 200
            res.end(JSON.stringify({ ok: true, images }))
            return
          }

          if (req.url.startsWith('/api/cms/save') && req.method === 'POST') {
            const data = await readJsonBody(req)
            const targetFile = path.resolve(__dirname, 'src/data/cmsOverrides.json')
            const temporaryFile = `${targetFile}.${process.pid}.tmp`
            fs.writeFileSync(temporaryFile, JSON.stringify(data, null, 2), 'utf8')
            fs.renameSync(temporaryFile, targetFile)
            res.statusCode = 200
            res.end(JSON.stringify({ ok: true, savedAt: new Date().toISOString() }))
            return
          }

          if (req.url.startsWith('/api/cms/upload-image') && req.method === 'POST') {
            const { filename, subfolder = 'autor-fama', dataUrl } = await readJsonBody(req)
            if (!filename || !dataUrl) {
              res.statusCode = 400
              res.end(JSON.stringify({ ok: false, message: 'Faltan datos de imagen' }))
              return
            }
            const safeFolder = String(subfolder).replace(/[^a-zA-Z0-9_-]/g, '')
            const safeName = String(filename)
              .toLowerCase()
              .replace(/\s+/g, '-')
              .replace(/[^a-z0-9._-]/g, '')
            const targetDir = safeFolder
              ? path.resolve(__dirname, 'public/images', safeFolder)
              : path.resolve(__dirname, 'public/images')
            fs.mkdirSync(targetDir, { recursive: true })

            const matches = String(dataUrl).match(/^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/]+={0,2})$/)
            if (!matches || !safeName || safeName.startsWith('.')) {
              res.statusCode = 400
              res.end(JSON.stringify({ ok: false, message: 'Imagen o nombre no válido.' }))
              return
            }
            const buffer = Buffer.from(matches[2], 'base64')
            const format = matches[1]
            const valid = format === 'png' ? buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
              : format === 'jpeg' ? buffer.subarray(0, 3).equals(Buffer.from([255, 216, 255]))
              : format === 'gif' ? ['GIF87a', 'GIF89a'].includes(buffer.subarray(0, 6).toString('ascii'))
              : buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'WEBP'
            const extensions: Record<string, string[]> = { png: ['png'], jpeg: ['jpg', 'jpeg'], gif: ['gif'], webp: ['webp'] }
            if (!valid || buffer.length > 8 * 1024 * 1024 || !extensions[format].includes(path.extname(safeName).slice(1))) {
              res.statusCode = 400
              res.end(JSON.stringify({ ok: false, message: 'Formato, extensión o tamaño de imagen no válido.' }))
              return
            }
            const filePath = path.join(targetDir, safeName)
            fs.writeFileSync(filePath, buffer)

            const publicUrl = safeFolder ? `/images/${safeFolder}/${safeName}` : `/images/${safeName}`
            res.statusCode = 200
            res.end(JSON.stringify({ ok: true, url: publicUrl }))
            return
          }

          if (req.url.startsWith('/api/cms/backup-drive') && req.method === 'POST') {
            const srcDir = path.resolve(__dirname)
            const destDir = 'G:\\Mi unidad\\02_DESARROLLO_WEB\\urielmonteroseijas.com'
            if (!fs.existsSync('G:\\Mi unidad')) {
              res.statusCode = 200
              res.end(
                JSON.stringify({
                  ok: false,
                  message: 'La unidad G:\\Mi unidad no está montada en este momento.',
                })
              )
              return
            }
            const cmd = `robocopy "${srcDir}" "${destDir}" /E /XD node_modules .git .vite-temp dist /R:1 /W:1`
            exec(cmd, (error: any) => {
              // robocopy exit codes 0-7 indicate success
              res.statusCode = 200
              res.end(
                JSON.stringify({
                  ok: !error || (typeof error.code === 'number' && error.code <= 7),
                  message: !error || (typeof error.code === 'number' && error.code <= 7)
                    ? 'Copia sincronizada en G:\\Mi unidad\\02_DESARROLLO_WEB\\urielmonteroseijas.com'
                    : 'La copia no se pudo completar. Revisa la unidad de destino.',
                })
              )
            })
            return
          }

          res.statusCode = 404
          res.end(JSON.stringify({ ok: false, message: 'Endpoint CMS no encontrado' }))
        } catch (err: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ ok: false, message: err?.message || 'Error interno en CMS local' }))
        }
      })
    },
  }
}

const isProd = process.env.BUILD_MODE === 'prod'
export default defineConfig({
  plugins: [
    react(),
    localCmsBackendPlugin(),
    sourceIdentifierPlugin({
      enabled: !isProd,
      attributePrefix: 'data-matrix',
      includeProps: true,
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'vendor-motion';
          if (id.includes('@radix-ui')) return 'vendor-radix';
          if (id.includes('@supabase')) return 'vendor-supabase';
          if (id.includes('lucide-react')) return 'vendor-icons';
          if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
})
