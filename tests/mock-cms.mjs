// A stand-in CMS for tests: serves a few blog posts, and nothing else, so every
// other page falls back to the built-in copy.
import { createServer } from "node:http"

const post = (slug, title, category, day) => ({
  slug,
  title,
  seo_title: "",
  seo_description: `${title}, in short.`,
  excerpt: `${title}, in short.`,
  published_at: { Time: `2026-12-${day}T12:00:00Z`, Valid: true },
  categories: [{ id: category, name: category, slug: category.toLowerCase() }],
  content: {
    version: 1,
    blocks: [
      { id: "p1", type: "paragraph", text: "An opening paragraph." },
      { id: "h1", type: "heading", level: 2, text: "Why it matters" },
      { id: "p2", type: "paragraph", text: "More detail." },
      { id: "h2", type: "heading", level: 2, text: "What comes next" },
      { id: "l1", type: "list", style: "bullet", items: ["One", "Two"] },
    ],
  },
})

const posts = [
  post("starting-narrow", "Why we are starting narrow", "Practice", "11"),
  post("better-instructions", "Writing a better instruction", "Practice", "10"),
  post("student-profiles", "Profiles for students", "Students", "09"),
  post("founding-group", "Inside the founding group", "Product", "08"),
]

createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost")
  const body =
    pathname === "/posts"
      ? { data: posts, total: posts.length }
      : pathname === "/health"
        ? {}
        : posts.find((p) => pathname === `/posts/${p.slug}`)
  const found = req.method === "GET" && body
  res.writeHead(found ? 200 : 404, { "Content-Type": "application/json" })
  res.end(JSON.stringify(found ? body : { error: "not found" }))
}).listen(Number(process.env.PORT ?? 3919))
