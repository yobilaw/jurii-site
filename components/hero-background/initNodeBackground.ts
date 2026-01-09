import * as THREE from "three"
import { nodeBgConfig as cfg } from "./config"

export function initNodeBackground(canvas: HTMLCanvasElement) {
  const scene = new THREE.Scene()

  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.z = 50

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  })

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)

  /* ---------------------------
     Nodes + velocities
  ---------------------------- */

  const nodes: THREE.Vector3[] = []
  const velocities: THREE.Vector3[] = []

  for (let i = 0; i < cfg.motion.nodeCount; i++) {
    nodes.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * cfg.bounds.x * 2,
        (Math.random() - 0.5) * cfg.bounds.y * 2,
        0,
      ),
    )

    velocities.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * cfg.motion.velocity,
        (Math.random() - 0.5) * cfg.motion.velocity,
        0,
      ),
    )
  }

  /* ---------------------------
     Base nodes
  ---------------------------- */

  const nodeGeometry = new THREE.BufferGeometry().setFromPoints(nodes)

  const nodeMaterial = new THREE.PointsMaterial({
    color: cfg.colors.node,
    size: 1.5,
    opacity: cfg.opacity.node,
    transparent: true,
    depthWrite: false,
  })

  const points = new THREE.Points(nodeGeometry, nodeMaterial)
  scene.add(points)

  /* ---------------------------
     Highlight node (single)
  ---------------------------- */

  const highlightGeometry = new THREE.BufferGeometry()

  const highlightMaterial = new THREE.PointsMaterial({
    color: cfg.highlight.color,
    size: Math.min(2.2, window.devicePixelRatio * 1.2),
    opacity: cfg.highlight.opacity,
    transparent: true,
    depthWrite: false,
  })

  const highlightPoints = new THREE.Points(highlightGeometry, highlightMaterial)
  highlightPoints.visible = false
  scene.add(highlightPoints)

  let highlightedIndex: number | null = null

  function randomBetween(min: number, max: number) {
    return Math.random() * (max - min) + min
  }

  function triggerHighlight() {
    highlightedIndex = Math.floor(Math.random() * nodes.length)
    highlightPoints.visible = true

    setTimeout(
      () => {
        highlightPoints.visible = false
        highlightedIndex = null
      },
      randomBetween(cfg.highlight.durationMin, cfg.highlight.durationMax),
    )

    setTimeout(
      triggerHighlight,
      randomBetween(cfg.highlight.intervalMin, cfg.highlight.intervalMax),
    )
  }

  /* ---------------------------
     Lines (reused geometry)
  ---------------------------- */

  const lineMaterial = new THREE.LineBasicMaterial({
    color: cfg.colors.line,
    opacity: cfg.opacity.line,
    transparent: true,
  })

  const lineGeometry = new THREE.BufferGeometry()
  const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial)
  scene.add(lineMesh)

  function updateLines() {
    const positions: number[] = []

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < cfg.motion.maxDistance) {
          positions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z)
        }
      }
    }

    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3))
  }

  /* ---------------------------
     Animation loop (FPS capped)
  ---------------------------- */

  let lastFrame = 0
  const frameInterval = 1000 / cfg.motion.fps

  function animate(time: number) {
    requestAnimationFrame(animate)
    if (time - lastFrame < frameInterval) return
    lastFrame = time

    nodes.forEach((node, i) => {
      node.add(velocities[i])

      if (Math.abs(node.x) > cfg.bounds.x) velocities[i].x *= -1
      if (Math.abs(node.y) > cfg.bounds.y) velocities[i].y *= -1
    })

    nodeGeometry.setFromPoints(nodes)

    if (highlightedIndex !== null) {
      highlightGeometry.setFromPoints([nodes[highlightedIndex]])
    }

    updateLines()
    renderer.render(scene, camera)
  }

  animate(0)
  triggerHighlight()

  /* ---------------------------
     Resize handling
  ---------------------------- */

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })

  /* ---------------------------
     Cleanup
  ---------------------------- */

  return () => {
    renderer.dispose()
  }
}
