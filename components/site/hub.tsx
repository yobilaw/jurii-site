/** The Jurii hub: an ink circle carrying the two mint dots of the wordmark. */
export const HUB_MARK = [
  "m 12687.5,18438.6 v 0 h 805.5 v -759.1 h -46.4 c -419.2,0 -759.1,339.8 -759.1,759.1",
  "m 13865.4,18438.6 v 0 h 805.4 v -759.1 h -46.3 c -419.3,0 -759.1,339.8 -759.1,759.1",
]

export function HubShape({
  x = 0,
  y = 0,
  r = 26,
  ring = true,
}: {
  x?: number
  y?: number
  r?: number
  ring?: boolean
}) {
  const k = r / 26
  return (
    <>
      {ring && (
        <circle cx={x} cy={y} r={r * 1.75} fill="none" stroke="#9c83ff" strokeOpacity={0.25} />
      )}
      <circle cx={x} cy={y} r={r} fill="#160a3a" stroke="#9c83ff" strokeWidth={2 * k} />
      <g
        transform={`translate(${x - 13.3 * k},${y + 5.1 * k}) scale(${0.013 * k},${-0.013 * k}) translate(-12680,-17660)`}
      >
        {HUB_MARK.map((d) => (
          <path key={d} d={d} fill="#33eda7" />
        ))}
      </g>
    </>
  )
}

export function Hub({ size = 56, ring = false }: { size?: number; ring?: boolean }) {
  const half = ring ? 46 : 28
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={`${-half} ${-half} ${half * 2} ${half * 2}`}
      className="shrink-0"
    >
      <HubShape ring={ring} />
    </svg>
  )
}

/** Two hubs and the connection between them. */
export function HubPair({ left, right }: { left?: string; right?: string }) {
  return (
    <div aria-hidden="true" className="w-full max-w-3xl">
      <svg aria-hidden="true" viewBox="0 0 760 120" className="block w-full overflow-visible">
        <line x1="80" y1="60" x2="680" y2="60" stroke="#9c83ff" strokeWidth="2.5" />
        <line
          className="hub-link"
          x1="80"
          y1="60"
          x2="680"
          y2="60"
          stroke="#4c00ff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <HubShape x={80} y={60} r={34} />
        <HubShape x={680} y={60} r={34} />
      </svg>
      <div className="mt-2 flex justify-between text-sm text-muted-foreground">
        <span className="w-[21%] text-center">{left}</span>
        <span className="w-[21%] text-center">{right}</span>
      </div>
    </div>
  )
}
