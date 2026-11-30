const http = require('node:http')
const { readFile } = require('node:fs/promises')
const { existsSync } = require('node:fs')
const { SYSTEM } = require('./persona.js')
const { tidyAnswer } = require('./lib/answer.js')

if (existsSync('.env')) process.loadEnvFile()

const key = process.env.GROQ_API_KEY
const port = Number(process.env.PORT) || 3000

function send(response, status, value, type = 'application/json') {
  response.writeHead(status, { 'Content-Type': type })
  if (Buffer.isBuffer(value)) {
    response.end(value)
  } else {
    response.end(typeof value === 'string' ? value : JSON.stringify(value))
  }
}

const server = http.createServer(async (request, response) => {
  if (request.url === '/api/chat') {
    // someone will definitely try a GET here. be polite about it.
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST')
      send(response, 405, { error: 'Use POST for this one' })
      return
    }

    let body = ''
    request.on('data', part => body += part)

    request.on('end', async () => {
      let message

      try {
        message = JSON.parse(body).message
      } catch {
        send(response, 400, { error: 'That was not JSON' })
        return
      }

      if (!message || !key) {
        send(response, 400, { error: message ? 'API key missing' : 'Message missing' })
        return
      }
      if (message.length > 500) {
        send(response, 400, { error: 'Question too long' })
        return
      }

      try {
        const groq = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${key}`
          },
          body: JSON.stringify({
            model: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
            messages: [
              { role: 'system', content: SYSTEM },
              { role: 'user', content: message.trim() }
            ],
            temperature: 0.8,
            max_tokens: 300
          })
        })

        const result = await groq.json()
        const answer = result.choices?.[0]?.message?.content
        send(response, groq.ok ? 200 : 502,
          groq.ok ? { message: tidyAnswer(answer || '...') } : { error: 'Groq request failed' })
      } catch {
        send(response, 502, { error: 'Could not reach Groq' })
      }
    })
    return
  }

  const file = request.url === '/' ? 'index.html' : request.url.slice(1).split('?')[0]
  const types = {
    'index.html': 'text/html',
    'horror.js': 'text/javascript',
    'styles.css': 'text/css',
    'favicon.svg': 'image/svg+xml',
    'calculator.glb': 'model/gltf-binary'
  }
  if (!types[file]) {
    send(response, 404, 'Not found', 'text/plain')
    return
  }

  try {
    const value = await readFile(`public/${file}`)
    send(response, 200, value, types[file])
  } catch {
    send(response, 404, 'Not found', 'text/plain')
  }
})

server.listen(port, '0.0.0.0', () => {
  console.log(`big teach is awake on port ${port}`)
})
