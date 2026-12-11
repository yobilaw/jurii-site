/** CMS page slugs that live under /legal on the site. */
export const LEGAL_SLUGS = [
  "privacy-policy",
  "terms-of-use",
  "professional-terms",
  "cookie-policy",
  "acceptable-use-policy",
  "complaints-procedure",
  "accessibility-statement",
  "security",
]

export function pagePath(slug: string): string {
  if (slug === "home") return "/"
  const encoded = encodeURIComponent(slug)
  return LEGAL_SLUGS.includes(slug) ? `/legal/${encoded}` : `/${encoded}`
}
