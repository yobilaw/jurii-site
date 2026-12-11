"use client"

import { Search } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { NetworkArt, seedFor } from "@/components/site/network-art"
import { cn } from "@/lib/utils"

export type Summary = { slug: string; title: string; excerpt: string; categories: string[] }

export function PostList({
  posts,
  count,
  featured,
  filters,
  titleTag: Title = "h3",
}: {
  posts: Summary[]
  count: number
  featured?: boolean
  /** Search and category buttons. */
  filters?: boolean
  titleTag?: "h2" | "h3"
}) {
  const [category, setCategory] = useState("All")
  const [shown, setShown] = useState(count)
  const [query, setQuery] = useState("")
  const categories = ["All", ...new Set(posts.flatMap((p) => p.categories))]
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const matching = posts.filter((p) => {
    const text = `${p.title} ${p.excerpt} ${p.categories.join(" ")}`.toLowerCase()
    return (
      (category === "All" || p.categories.includes(category)) &&
      words.every((word) => text.includes(word))
    )
  })
  // A large first card only makes sense for the unfiltered list.
  const lead = featured && category === "All" && words.length === 0

  return (
    <div className="flex flex-col gap-10">
      {filters && (
        <label className="flex h-12 w-full max-w-sm items-center gap-2.5 rounded-xl border border-input bg-white px-3.5">
          <Search className="size-[18px] shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setShown(count)
            }}
            placeholder="Search articles"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-offset-4"
          />
        </label>
      )}
      {filters && categories.length > 1 && (
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Categories</legend>
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name)
                setShown(count)
              }}
              className={cn(
                "min-h-10 rounded-full border bg-white px-4 text-sm font-medium",
                category === name && "border-ink bg-ink text-white",
              )}
            >
              {name}
            </button>
          ))}
        </fieldset>
      )}
      {matching.length === 0 && (
        <output className="rounded-3xl bg-muted p-10 text-center text-muted-foreground">
          No articles match your search.
        </output>
      )}
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {matching.slice(0, shown).map((post, i) => (
          <li key={post.slug} className={cn(lead && i === 0 && "sm:col-span-2 lg:col-span-3")}>
            <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-4">
              <div
                className={cn(
                  "overflow-hidden rounded-2xl bg-ink",
                  lead && i === 0 ? "h-80" : "h-48",
                )}
              >
                <NetworkArt seed={seedFor(post.slug)} />
              </div>
              {post.categories[0] && (
                <span className="font-mono text-xs uppercase tracking-widest text-violet">
                  {post.categories[0]}
                </span>
              )}
              <Title className="text-2xl font-semibold leading-tight tracking-tight group-hover:text-violet">
                {post.title}
              </Title>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
      {matching.length > shown && (
        <button
          type="button"
          onClick={() => setShown(shown + count)}
          className="min-h-11 self-center rounded-lg border bg-white px-6 font-semibold"
        >
          Show more
        </button>
      )}
    </div>
  )
}
