"use client"

import { useEffect, useRef } from "react"
import { nodeBgConfig as cfg } from "./config"
import { initNodeBackground } from "./initNodeBackground"

export default function NodeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const isMobile = window.innerWidth < cfg.breakpoints.mobile
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (isMobile || reducedMotion) return

    if (!canvasRef.current) return
    return initNodeBackground(canvasRef.current)
  }, [])

  return (
    <>
      {/* Static fallback */}
      <div
        className="absolute inset-0 bg-cover bg-center md:hidden"
        style={{ backgroundImage: "url(/hero-bg-static.png)" }}
      />

      {/* WebGL background */}
      <canvas ref={canvasRef} className="absolute inset-0 hidden md:block" />
    </>
  )
}
