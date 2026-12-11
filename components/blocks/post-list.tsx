"use client"

import Link from "next/link"
import { useState } from "react"
import { NetworkArt } from "@/components/site/network-art"
import { cn } from "@/lib/utils"

type Summary = { slug: string; title: string; excerpt: string; categories: string[] }

const seedFor = (slug: string) => [...slug].reduce((sum, c) => sum + c.charCodeAt(0), 0)

export function PostList({
  posts,
  count,
  featured,
  filters,
}: {
  posts: Summary[]
  count: number
  featured?: boolean
  filters?: boolean
}) {
  const [category, setCategory] = useState("All")
  const [shown, setShown] = useState(count)
  const categories = ["All", ...new Set(posts.flatMap((p) => p.categories))]
  const matching = posts.filter((p) => category === "All" || p.categories.includes(category))

  return (
    <div className="flex flex-col gap-10">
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
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {matching.slice(0, shown).map((post, i) => (
          <li key={post.slug} className={cn(featured && i === 0 && "sm:col-span-2 lg:col-span-3")}>
            <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-4">
              <div
                className={cn(
                  "overflow-hidden rounded-2xl bg-ink",
                  featured && i === 0 ? "h-80" : "h-48",
                )}
              >
                <NetworkArt seed={seedFor(post.slug)} />
              </div>
              {post.categories[0] && (
                <span className="font-mono text-xs uppercase tracking-widest text-violet">
                  {post.categories[0]}
                </span>
              )}
              <h3 className="text-2xl font-semibold leading-tight tracking-tight group-hover:text-violet">
                {post.title}
              </h3>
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
