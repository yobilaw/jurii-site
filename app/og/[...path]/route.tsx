import { ImageResponse } from "next/og"
import { getPage, getPost } from "@/lib/cms/content"

const size = { width: 1200, height: 630 }

// Network drawn behind the title: [x, y] points and the links between them.
const NODES = [
  [760, 90],
  [900, 190],
  [1080, 120],
  [830, 330],
  [1010, 300],
  [1150, 380],
  [920, 480],
  [1090, 540],
  [720, 520],
]
const LINKS = [
  [0, 1],
  [1, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [3, 4],
  [4, 5],
  [3, 6],
  [4, 6],
  [5, 7],
  [6, 7],
  [6, 8],
  [3, 8],
]
const HUBS = [1, 4, 6]

/**
 * Share images: /og/<page slug> or /og/blog/<post slug>. The title comes from
 * the CMS, never from the address, so the route cannot be made to say anything.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  const item =
    path.length === 1
      ? await getPage(path[0])
      : path.length === 2 && path[0] === "blog"
        ? await getPost(path[1])
        : null
  if (!item) return new Response("Not found", { status: 404 })
  const title = path[0] === "home" ? "Legal work, connected." : item.title

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#160a3a",
        color: "white",
      }}
    >
      <svg
        aria-hidden="true"
        width={size.width}
        height={size.height}
        style={{ position: "absolute" }}
      >
        {LINKS.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={NODES[a][0]}
            y1={NODES[a][1]}
            x2={NODES[b][0]}
            y2={NODES[b][1]}
            stroke="#4a3590"
            strokeWidth="2"
          />
        ))}
        {NODES.map(([x, y], i) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={HUBS.includes(i) ? 30 : 6}
            fill={HUBS.includes(i) ? "#1b1240" : "#8c6bff"}
            stroke="#8c6bff"
            strokeWidth="3"
          />
        ))}
        {HUBS.map((i) => (
          <g key={i} fill="#33eda7">
            <rect x={NODES[i][0] - 13} y={NODES[i][1] - 5} width="10" height="10" rx="2" />
            <rect x={NODES[i][0] + 3} y={NODES[i][1] - 5} width="10" height="10" rx="2" />
          </g>
        ))}
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          width: 760,
        }}
      >
        <div style={{ display: "flex", fontSize: 40, color: "#33eda7" }}>Jurii</div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 28, color: "#b4adc9" }}>jurii.io</div>
      </div>
    </div>,
    size,
  )
}
