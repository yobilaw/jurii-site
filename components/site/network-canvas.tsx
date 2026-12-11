"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { startNetwork } from "./network-scene"

/**
 * The three.js network. Decorative: it stops while off screen, draws a single
 * still frame for reduced motion, and is simply absent without WebGL.
 */
export function NetworkCanvas({ dark = false, className }: { dark?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let stop: (() => void) | undefined
    let cancelled = false
    startNetwork(host, dark)
      .then((cleanup) => {
        if (cancelled) cleanup()
        else stop = cleanup
      })
      .catch(() => {})
    return () => {
      cancelled = true
      stop?.()
    }
  }, [dark])

  return <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)} />
}
