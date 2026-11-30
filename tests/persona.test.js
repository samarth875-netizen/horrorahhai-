// small guard so both haunts keep telling the same story
// (server.js and api/chat.js import the exact same prompt)

const test = require('node:test')
const assert = require('node:assert/strict')
const { SYSTEM } = require('../persona.js')

test('big teach has a prompt', () => {
  assert.equal(typeof SYSTEM, 'string')
  assert.ok(SYSTEM.trim().length > 0)
})

test('the prompt keeps its name and its rules', () => {
  assert.match(SYSTEM, /big teach/)
  assert.match(SYSTEM, /stay in character/i)
  assert.match(SYSTEM, /never mention being an AI/i)
  assert.match(SYSTEM, /briefly|short/i)
})
