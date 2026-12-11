import { cn } from "@/lib/utils"
import { HubShape } from "./hub"

/** A stable seed for a page's artwork. */
export const seedFor = (text: string) => [...text].reduce((sum, c) => sum + c.charCodeAt(0), 0)

/** A small still network with one hub. The same seed always draws the same picture. */
export function NetworkArt({
  seed = 1,
  dark = true,
  showHub = true,
  className,
}: {
  seed?: number
  dark?: boolean
  showHub?: boolean
  className?: string
}) {
  let state = (seed * 9301 + 49297) % 233280
  const random = () => {
    state = (state * 9301 + 49297) % 233280
    return state / 233280
  }
  const points = Array.from({ length: 26 }, (_, id) => ({
    id,
    x: Math.round(10 + random() * 380),
    y: Math.round(10 + random() * 220),
  }))
  const hub = points[seed % points.length]
  const links = points.flatMap((a, i) =>
    points
      .slice(i + 1)
      .filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 95)
      .map((b) => ({ a, b })),
  )
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
    >
      {links.map(({ a, b }) => (
        <line
          key={`${a.id}-${b.id}`}
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke={a === hub || b === hub ? "#8c6bff" : dark ? "#3a2d6b" : "#ddd6e8"}
          strokeWidth="1.5"
        />
      ))}
      {points.map((p) => (
        <circle key={p.id} cx={p.x} cy={p.y} r="4" fill={dark ? "#5b4a9e" : "#c9c0d9"} />
      ))}
      {showHub && <HubShape x={hub.x} y={hub.y} r={18} />}
    </svg>
  )
}
