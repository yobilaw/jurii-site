"use client"

import { ArrowRight, Menu as MenuIcon, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { signInUrl } from "@/lib/site-url"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"
import { NetworkArt } from "./network-art"
import { ButtonLink, Container, SmartLink } from "./ui"

type Props = { links: { label: string; href: string }[] }

export function Header({ links }: Props) {
  const pathname = usePathname()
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
        <div className="ml-auto hidden items-center gap-5 xl:flex">
          <a href={signInUrl} className="text-[15px] font-medium">
            Sign in
          </a>
          <ButtonLink href="/founding-members" variant={dark ? "inverse" : "primary"}>
            Become a founding member
          </ButtonLink>
        </div>
        <MobileMenu links={links} dark={dark} />
      </Container>
    </header>
  )
}

/**
 * A full-screen menu. A modal dialog keeps keyboard focus inside it and closes
 * on Escape without any extra code.
 */
function MobileMenu({ links, dark }: Props & { dark: boolean }) {
  const pathname = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const close = () => dialog.current?.close()

  // biome-ignore lint/correctness/useExhaustiveDependencies: close whenever the page changes
  useEffect(close, [pathname])

  useEffect(() => {
    // An open modal on a wide screen would leave the page unusable.
    const wide = window.matchMedia("(min-width: 1280px)")
    const onChange = () => wide.matches && dialog.current?.close()
    wide.addEventListener("change", onChange)
    return () => wide.removeEventListener("change", onChange)
  }, [])

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}
        className={cn(
          "ml-auto grid size-11 place-items-center rounded-lg border xl:hidden",
          dark && "border-ink-line",
        )}
      >
        <MenuIcon className="size-5" />
      </button>
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Menu"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-ink text-white open:flex"
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-ink-line px-5">
          <Link href="/" aria-label="Jurii home" onClick={close}>
            <Logo />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="grid size-11 place-items-center rounded-lg border border-ink-line"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Main" className="flex flex-col px-5 py-3">
          {links.map((link) => (
            // biome-ignore lint/a11y/useKeyWithClickEvents: the link inside handles the keyboard
            // biome-ignore lint/a11y/noStaticElementInteractions: closes after a link is chosen
            <div key={link.href} onClick={close} className="border-b border-ink-line">
              <SmartLink
                href={link.href}
                className="flex items-center justify-between py-4 text-[22px] font-semibold"
              >
                {link.label}
                <ArrowRight className="size-5 text-lilac" aria-hidden="true" />
              </SmartLink>
            </div>
          ))}
        </nav>
        <div className="relative mt-auto flex flex-col gap-3 p-5 pb-8">
          <NetworkArt
            seed={3}
            showHub={false}
            className="pointer-events-none absolute inset-0 opacity-40"
          />
          <Link
            href="/founding-members"
            onClick={close}
            className="relative grid min-h-13 place-items-center rounded-xl bg-white font-semibold text-ink"
          >
            Become a founding member
          </Link>
          <a
            href={signInUrl}
            className="relative grid min-h-13 place-items-center rounded-xl border border-ink-line bg-ink font-semibold"
          >
            Sign in
          </a>
        </div>
      </dialog>
    </>
  )
}
