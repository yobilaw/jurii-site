import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>
}

export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p
      className={cn(
        "font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  )
}

export function Heading({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <h2
      className={cn(
        "whitespace-pre-line text-balance text-3xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  )
}

const buttonStyles = {
  primary: "bg-violet text-white hover:bg-violet-deep",
  outline: "border border-input bg-white text-ink hover:bg-muted",
  inverse: "bg-white text-ink hover:bg-muted",
  ghost: "text-white hover:bg-white/10",
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string
  variant?: keyof typeof buttonStyles
  className?: string
  children: ReactNode
}) {
  return (
    <SmartLink
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-[15px] font-semibold transition-colors",
        buttonStyles[variant],
        className,
      )}
    >
      {children}
    </SmartLink>
  )
}

/** CMS links can be anything an editor types, so only known-safe schemes become links. */
export function safeHref(href: string): string {
  return /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(href) ? href : "#"
}

export function SmartLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  const safe = safeHref(href)
  if (safe.startsWith("/")) {
    return (
      <Link href={safe} className={className}>
        {children}
      </Link>
    )
  }
  return (
    <a href={safe} className={className}>
      {children}
    </a>
  )
}

/** The inline markdown the CMS allows: links and bold. */
export function Inline({ text }: { text: string }) {
  let offset = 0
  return text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g).map((part) => {
    const key = offset
    offset += part.length
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) {
      return (
        <SmartLink key={key} href={link[2]} className="font-medium text-violet underline">
          {link[1]}
        </SmartLink>
      )
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}
