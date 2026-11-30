// server.js reads from public/, vercel serves the root files.
// if they drift apart the local build and the live site tell different jokes.
// run this before committing: npm run check:sync

const { readFileSync } = require('node:fs')
const { createHash } = require('node:crypto')
const path = require('node:path')

const root = path.join(__dirname, '..')
const files = ['index.html', 'styles.css', 'horror.js', 'calculator.glb']

const hash = file => createHash('sha256')
  .update(readFileSync(path.join(root, file)))
  .digest('hex')

let broken = false

for (const file of files) {
  const a = hash(file)
  const b = createHash('sha256')
    .update(readFileSync(path.join(root, 'public', file)))
    .digest('hex')

  if (a === b) {
    console.log(`ok   ${file}`)
  } else {
    console.error(`DIFF ${file} (root and public/ do not match)`)
    broken = true
  }
}

if (broken) process.exitCode = 1
