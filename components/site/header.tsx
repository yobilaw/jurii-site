"use client"

import { Menu as MenuIcon, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"
import { ButtonLink, Container, SmartLink } from "./ui"

export function Header({ links }: { links: { label: string; href: string }[] }) {
  const pathname = usePathname()
  // The menu is tied to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const dark = pathname === "/founding-members"

  return (
    <header
      className={cn(
        "relative z-20 border-b",
        dark ? "border-ink-line bg-ink text-white" : "bg-background text-ink",
      )}
    >
      <Container className="flex h-[76px] items-center gap-8">
        <Link href="/" aria-label="Jurii home" className={dark ? "text-white" : "text-violet"}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 gap-6 text-[15px] font-medium xl:flex">
          {links.map((link) => (
            <SmartLink
              key={link.href}
              href={link.href}
              className={cn(
                "border-b-2 border-transparent py-2",
                pathname === link.href && "border-current font-semibold",
                pathname === link.href && !dark && "text-violet",
              )}
            >
              {link.label}
            </SmartLink>
          ))}
        </nav>
        <div className="ml-auto hidden xl:block">
          <ButtonLink href="/founding-members" variant={dark ? "inverse" : "primary"}>
            Become a founding member
          </ButtonLink>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenOn(open ? null : pathname)}
          className={cn(
            "ml-auto grid size-11 place-items-center rounded-lg border xl:hidden",
            dark && "border-ink-line",
          )}
        >
          {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-inherit xl:hidden">
          <Container className="flex flex-col py-4">
            {links.map((link) => (
              <SmartLink key={link.href} href={link.href} className="py-3 text-lg font-medium">
                {link.label}
              </SmartLink>
            ))}
            <ButtonLink
              href="/founding-members"
              variant={dark ? "inverse" : "primary"}
              className="mt-3"
            >
              Become a founding member
            </ButtonLink>
          </Container>
        </nav>
      )}
    </header>
  )
}
