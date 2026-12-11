import type { LinkItem } from "./types"

/** The link for a menu or footer item; null for placeholders. */
export function linkHref(item: LinkItem): string | null {
  const value = item.destination_value
  if (!value || item.destination_type === "placeholder") return null
  if (item.destination_type === "email") return `mailto:${value}`
  if (item.destination_type === "phone") return `tel:${value.replace(/[\s()-]/g, "")}`
  return value
}
