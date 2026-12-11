import { HUB_MARK } from "./hub"

const COLORS = {
  dark: { line: 0x3a2d6b, node: 0x6b57b8, route: 0x8c6bff, pulse: 0xd8ccff },
  light: { line: 0xd6cde8, node: 0xb9acd8, route: 0x8c6bff, pulse: 0x4c00ff },
}

// Hub positions on the lattice, as fractions of its width and height.
const HUBS = [
  [0.14, 0.34],
  [0.31, 0.7],
  [0.46, 0.28],
  [0.58, 0.62],
  [0.72, 0.38],
  [0.86, 0.72],
  [0.9, 0.18],
]

function hubTexture(): HTMLCanvasElement {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext("2d")
  if (!ctx) return canvas
  const r = 66
  const k = r / 26
  ctx.translate(128, 128)
  ctx.beginPath()
  ctx.arc(0, 0, r * 1.7, 0, Math.PI * 2)
  ctx.strokeStyle = "rgba(140,107,255,0.3)"
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.fillStyle = "#1b1240"
  ctx.fill()
  ctx.strokeStyle = "#8c6bff"
  ctx.lineWidth = 2 * k
  ctx.stroke()
  ctx.translate(-13.3 * k, 5.1 * k)
  ctx.scale(0.013 * k, -0.013 * k)
  ctx.translate(-12680, -17660)
  ctx.fillStyle = "#33eda7"
  for (const d of HUB_MARK) ctx.fill(new Path2D(d))
  return canvas
}

export async function startNetwork(host: HTMLElement, dark: boolean): Promise<() => void> {
  const THREE = await import("three")
  const color = dark ? COLORS.dark : COLORS.light
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%"
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 1000)
  camera.position.set(0, 0, 120)

  // A lattice that leans back: more upright than a floor, with depth towards the top.
  const group = new THREE.Group()
  group.rotation.x = -0.72
  scene.add(group)

  const cols = 17
  const rows = 9
  const width = 190
  const height = 105
  let state = 7
  const random = () => {
    state = (state * 9301 + 49297) % 233280
    return state / 233280
  }
  const nodes = Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    return {
      x: (col / (cols - 1) - 0.5) * width + (random() - 0.5) * 8,
      y: (row / (rows - 1) - 0.5) * height + (random() - 0.5) * 8,
      phase: random() * Math.PI * 2,
    }
  })
  const hubs = HUBS.map(
    ([fx, fy]) => Math.round(fy * (rows - 1)) * cols + Math.round(fx * (cols - 1)),
  )

  const edges: [number, number][] = []
  for (let i = 0; i < nodes.length; i++) {
    const col = i % cols
    if (col < cols - 1) edges.push([i, i + 1])
    if (i + cols < nodes.length) edges.push([i, i + cols])
    if (col < cols - 1 && i + cols + 1 < nodes.length && random() > 0.6) {
      edges.push([i, i + cols + 1])
    }
  }

  // Highlighted routes walk the lattice from one hub to the next.
  const routes: [number, number][] = []
  for (let h = 0; h < hubs.length - 1; h++) {
    let at = hubs[h]
    const to = hubs[h + 1]
    while (at !== to) {
      const dc = Math.sign((to % cols) - (at % cols))
      const dr = Math.sign(Math.floor(to / cols) - Math.floor(at / cols))
      const next = at + dc + dr * cols
      routes.push([at, next])
      at = next
    }
  }

  const positions = new Float32Array(nodes.length * 3)
  const linePositions = new Float32Array(edges.length * 6)
  const routePositions = new Float32Array(routes.length * 6)
  const pulsePositions = new Float32Array(routes.length * 3)

  const geometry = (array: Float32Array) => {
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.BufferAttribute(array, 3))
    return g
  }
  const lineGeo = geometry(linePositions)
  const routeGeo = geometry(routePositions)
  const nodeGeo = geometry(positions)
  const pulseGeo = geometry(pulsePositions)
  const lineMat = new THREE.LineBasicMaterial({
    color: color.line,
    transparent: true,
    opacity: 0.9,
  })
  const routeMat = new THREE.LineBasicMaterial({ color: color.route })
  const nodeMat = new THREE.PointsMaterial({ color: color.node, size: 1.3 })
  const pulseMat = new THREE.PointsMaterial({ color: color.pulse, size: 1.7 })
  const parts = [
    new THREE.LineSegments(lineGeo, lineMat),
    new THREE.LineSegments(routeGeo, routeMat),
    new THREE.Points(nodeGeo, nodeMat),
    new THREE.Points(pulseGeo, pulseMat),
  ]
  for (const part of parts) {
    part.frustumCulled = false
    group.add(part)
  }

  const texture = new THREE.CanvasTexture(hubTexture())
  texture.colorSpace = THREE.SRGBColorSpace
  const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false })
  const sprites = hubs.map(() => {
    const sprite = new THREE.Sprite(spriteMat)
    sprite.scale.set(17, 17, 1)
    group.add(sprite)
    return sprite
  })

  const copy = (from: number, target: Float32Array, at: number) => {
    target[at] = positions[from * 3]
    target[at + 1] = positions[from * 3 + 1]
    target[at + 2] = positions[from * 3 + 2]
  }

  function draw(time: number) {
    const t = time / 1000
    nodes.forEach((n, i) => {
      positions[i * 3] = n.x + Math.sin(t * 0.35 + n.phase) * 1.2
      positions[i * 3 + 1] = n.y + Math.cos(t * 0.3 + n.phase) * 1.2
      positions[i * 3 + 2] = Math.sin(t * 0.5 + n.phase) * 2.2
    })
    edges.forEach(([a, b], i) => {
      copy(a, linePositions, i * 6)
      copy(b, linePositions, i * 6 + 3)
    })
    routes.forEach(([a, b], i) => {
      copy(a, routePositions, i * 6)
      copy(b, routePositions, i * 6 + 3)
      // One pulse on every fourth segment, travelling along it.
      const f = (t * 0.45 + i * 0.17) % 1
      for (let axis = 0; axis < 3; axis++) {
        pulsePositions[i * 3 + axis] =
          i % 4 === 0
            ? positions[a * 3 + axis] * (1 - f) + positions[b * 3 + axis] * f
            : positions[a * 3 + axis]
      }
    })
    sprites.forEach((sprite, i) => {
      const n = hubs[i] * 3
      sprite.position.set(positions[n], positions[n + 1], positions[n + 2])
    })
    for (const g of [lineGeo, routeGeo, nodeGeo, pulseGeo]) g.attributes.position.needsUpdate = true
    renderer.render(scene, camera)
  }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let frame = 0
  let visible = true
  let last = 0
  const loop = (time: number) => {
    frame = requestAnimationFrame(loop)
    if (!visible || time - last < 33) return
    last = time
    draw(time)
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Keep the lattice filling narrow screens.
    camera.position.z = w / h < 1 ? 105 : 120
    camera.updateProjectionMatrix()
    draw(last)
  }
  const resizer = new ResizeObserver(resize)
  resizer.observe(host)
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
  })
  watcher.observe(host)
  resize()

  // Phones get a still frame until the first touch or scroll, so the animation
  // does not compete with the page while it is loading.
  const wake = ["scroll", "pointerdown", "keydown"] as const
  const stopWaiting = () => {
    for (const type of wake) window.removeEventListener(type, animate)
  }
  function animate() {
    stopWaiting()
    frame = requestAnimationFrame(loop)
  }
  if (!still) {
    if (window.matchMedia("(max-width: 767px)").matches) {
      for (const type of wake) window.addEventListener(type, animate, { passive: true })
    } else animate()
  }

  return () => {
    stopWaiting()
    cancelAnimationFrame(frame)
    resizer.disconnect()
    watcher.disconnect()
    for (const g of [lineGeo, routeGeo, nodeGeo, pulseGeo]) g.dispose()
    for (const m of [lineMat, routeMat, nodeMat, pulseMat, spriteMat]) m.dispose()
    texture.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
  }
}
