// painting the answer straight onto the model's lcd texture.
// that way it stays glued to the screen when you spin the thing around.
// the calculator itself is a ready-made model - i only draw on it.

import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

const ask = document.getElementById('ask')

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.setSize(innerWidth, innerHeight)
document.getElementById('view').appendChild(renderer.domElement)

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100)
camera.position.set(4, 3.2, 6.2) // eyeballed until the whole thing fit
scene.add(new THREE.AmbientLight(0xffffff, 1.1))
const sun = new THREE.DirectionalLight(0xffffff, 1.6)
sun.position.set(3, 6, 4)
scene.add(sun)

const controls = new OrbitControls(camera, renderer.domElement)
controls.target.set(0, 0.3, -0.4)
controls.enableDamping = true
// tried auto-rotate once, looked cheap. never again.

// live screen: original texture + whatever was asked
const canvas = document.createElement('canvas')
canvas.width = canvas.height = 2048
const ctx = canvas.getContext('2d')
const screenTex = new THREE.CanvasTexture(canvas)
screenTex.flipY = false // gltf uv origin is top-left, don't "fix" this
screenTex.colorSpace = THREE.SRGBColorSpace
let base = null
let lcd = null
let lcdColor = '#ccd6d9'
let pendingText = null // if they type before the model is done loading

new GLTFLoader().load('./calculator.glb', gltf => {
  gltf.scene.traverse(o => {
    if (!o.isMesh) return
    base = o.material.map.image
    ctx.drawImage(base, 0, 0)
    lcd = measureLcd()
    lcdColor = lcd.color
    o.material.map = screenTex
    o.material.needsUpdate = true
  })
  scene.add(gltf.scene)
  console.log('calculator loaded')
  if (pendingText) { paint(pendingText); pendingText = null }
})

// find the lcd quad by scanning the atlas for the pale blue-ish patch.
// x0/y0/w/h below came from staring at the texture in an image editor.
function measureLcd() {
  const x0 = 100, y0 = 800, w = 950, h = 400
  const d = ctx.getImageData(x0, y0, w, h).data
  const rows = []
  let minY = 1e9, maxY = -1e9
  for (let y = 0; y < h; y++) {
    let a = 1e9, b = -1e9
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      if (d[i] > 140 && d[i + 2] - d[i] > 5 && d[i + 1] - d[i] > 2) {
        if (x < a) a = x
        if (x > b) b = x
      }
    }
    if (b >= a) {
      rows[y] = [a + x0, b + x0]
      if (y + y0 < minY) minY = y + y0
      if (y + y0 > maxY) maxY = y + y0
    }
  }
  const top = rows[minY - y0 + 1]
  const bottom = rows[maxY - y0 - 1]
  const i = ((1000 - y0) * w + (500 - x0)) * 4
  return {
    lt: [top[0], minY], rt: [top[1], minY],
    lb: [bottom[0], maxY], rb: [bottom[1], maxY],
    sw: top[1] - top[0], sh: maxY - minY,
    color: `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`
  }
}

// TODO: break long words instead of shrinking the font forever
function wrap(text, width) {
  const out = []
  let cur = ''
  for (const word of text.split(/\s+/)) {
    const trial = cur ? cur + ' ' + word : word
    if (ctx.measureText(trial).width > width && cur) {
      out.push(cur)
      cur = word
    } else {
      cur = trial
    }
  }
  if (cur) out.push(cur)
  return out
}

function paint(text) {
  if (!base || !lcd) { pendingText = text; return } // hold that thought
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.drawImage(base, 0, 0)
  // squish our rectangle onto the measured quad
  const { lt, rt, lb, sw, sh } = lcd
  ctx.setTransform(
    (rt[0] - lt[0]) / sw, (rt[1] - lt[1]) / sw,
    (lb[0] - lt[0]) / sh, (lb[1] - lt[1]) / sh,
    lt[0], lt[1]
  )
  ctx.fillStyle = lcdColor
  ctx.fillRect(0, 0, sw, sh)
  ctx.fillStyle = '#1a1d1f'
  let size = 40
  ctx.font = `bold ${size}px monospace`
  let lines = wrap(text, sw - 16)
  while (lines.length * size * 1.2 > sh - 12 && size > 18) {
    size -= 4
    ctx.font = `bold ${size}px monospace`
    lines = wrap(text, sw - 16)
  }
  ctx.font = `bold ${size}px monospace`
  lines.forEach((line, i) => ctx.fillText(line, 8, 8 + size * (i + 0.8)))
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  screenTex.needsUpdate = true
}

ask.addEventListener('keydown', async event => {
  if (event.key !== 'Enter') return
  const question = ask.value.trim()
  if (!question) return
  ask.value = ''
  paint('...') // waiting on groq
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question })
    })
    const data = await response.json()
    paint(response.ok ? (data.message || '...') : `error ${response.status}`)
  } catch {
    paint('no answer')
  }
})

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth, innerHeight)
})

// yeah, the size is in css too. css stretches it, this keeps the buffer sharp.
renderer.setAnimationLoop(() => {
  controls.update()
  renderer.render(scene, camera)
})
