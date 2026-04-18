import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const telegaConfigPath = path.join(rootDir, 'telega.local.json')
const port = Number(process.env.PORT || 8787)

function json(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  })
  res.end(JSON.stringify(payload))
}

async function loadTelegramConfig() {
  const raw = await readFile(telegaConfigPath, 'utf8')
  return JSON.parse(raw)
}

async function sendTelegramMessage({ name, phone, language }) {
  const { botToken, chatId } = await loadTelegramConfig()

  if (!botToken || !chatId || botToken.includes('PUT_') || chatId.includes('PUT_')) {
    throw new Error('Telegram config is missing. Fill telega.local.json first.')
  }

  const message = [
    'New contact request from Jumboo',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Language: ${language.toUpperCase()}`,
    `Time: ${new Date().toISOString()}`,
  ].join('\n')

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Telegram API error: ${errorText}`)
  }
}

async function parseBody(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

function getContentType(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8'
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8'
  if (filePath.endsWith('.js')) return 'application/javascript; charset=utf-8'
  if (filePath.endsWith('.svg')) return 'image/svg+xml'
  if (filePath.endsWith('.webp')) return 'image/webp'
  if (filePath.endsWith('.png')) return 'image/png'
  return 'application/octet-stream'
}

async function serveStatic(req, res) {
  const requestUrl = new URL(req.url || '/', `http://${req.headers.host}`)
  const pathname = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname
  let filePath = path.join(distDir, pathname)

  try {
    const fileStat = await stat(filePath)
    if (fileStat.isDirectory()) filePath = path.join(filePath, 'index.html')
    const file = await readFile(filePath)
    res.writeHead(200, { 'Content-Type': getContentType(filePath) })
    res.end(file)
    return
  } catch {
    const fallback = await readFile(path.join(distDir, 'index.html'))
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(fallback)
  }
}

const server = createServer(async (req, res) => {
  if (!req.url) {
    json(res, 400, { ok: false, error: 'Missing URL' })
    return
  }

  if (req.method === 'OPTIONS') {
    json(res, 204, {})
    return
  }

  if (req.url === '/api/health') {
    json(res, 200, { ok: true })
    return
  }

  if (req.url === '/api/contact' && req.method === 'POST') {
    try {
      const body = await parseBody(req)
      const { name, phone, consent, language } = body

      if (!name || !phone || !consent) {
        json(res, 400, { ok: false, error: 'Missing required fields' })
        return
      }

      await sendTelegramMessage({ name, phone, language: language || 'pl' })
      json(res, 200, { ok: true })
      return
    } catch (error) {
      json(res, 500, { ok: false, error: error instanceof Error ? error.message : 'Unknown server error' })
      return
    }
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    await serveStatic(req, res)
    return
  }

  json(res, 404, { ok: false, error: 'Not found' })
})

server.listen(port, () => {
  console.log(`Jumboo contact server running at http://localhost:${port}`)
})
