const test = require('node:test')
const assert = require('node:assert/strict')
const { tidyAnswer, FALLBACK } = require('../lib/answer.js')

test('fancy spaces and hyphens become plain typing', () => {
  const messy = "2\u00a0+\u202f2 = 4, abacus\u2011wielder"
  assert.equal(tidyAnswer(messy), "2 + 2 = 4, abacus-wielder")
})

test('curly quotes come back as straight ones', () => {
  assert.equal(tidyAnswer('\u201cParis\u201d'), '"Paris"')
})

test('a stock refusal does not break the character', () => {
  assert.equal(tidyAnswer("I'm sorry, but I can't comply with that."), FALLBACK)
})

test('a normal answer is left alone', () => {
  assert.equal(tidyAnswer('Four, dumb ahh person.'), 'Four, dumb ahh person.')
})
