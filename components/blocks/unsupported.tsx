/** A block type with no component yet: invisible live, called out in development. */
export function Unsupported({ type }: { type: string }) {
  console.warn(`No component for CMS block type "${type}"`)
  if (process.env.NODE_ENV === "production") return null
  return <p className="p-4 text-center text-destructive">No component for block type “{type}”.</p>
}
