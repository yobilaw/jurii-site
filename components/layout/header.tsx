"use client"

import * as React from "react"
import Link from "next/link"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetTrigger, SheetContent, SheetFooter, SheetClose, SheetTitle, SheetHeader } from "@/components/ui/sheet"
import { Menu } from 'lucide-react'
import { Button } from "../ui/button"
import { Logo, LogoMenu } from "./Logo"

function NavigationMenuBar() {
  return (
    <NavigationMenu viewport={false} className="z-999 hidden md:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="bg-transparent text-background">
            Designed For
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a
                    className="from-primary/50 to-primary flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                    href="/"
                  >
                    <div className="mt-4 mb-2 text-lg text-background font-bold">
                      Why Jurii?
                    </div>
                    <p className="text-background text-sm leading-tight">
                      A smarter way for legal professionals to connect, collaborate, and grow together.
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              <ListItem href="/solicitors" title="Solicitors">
                Find the right barrister faster and manage instructions with ease.
              </ListItem>
              <ListItem href="/barristers" title="Barristers">
                Receive quality instructions, grow your exposure, and get paid securely.
              </ListItem>
              <ListItem href="/students" title="Law Students">
                Gain real-world experience, mentorship, and career-ready skills.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className="bg-transparent text-background">
            <Link href="/about">About</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className="group/navlink hover:bg-primary hover:text-background">
          <div className="text-sm leading-none font-medium group-hover/navlink:font-bold">{title}</div>
          <p className="text-muted-foreground group-hover/navlink:text-background line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}


function NavigationMenuMobile() {
  return (
    <div className="flex md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size='icon'>
            <Menu className="text-background" />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              <LogoMenu dark />
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-6 p-4">
            <div>
              <div className="text-xl leading-none font-bold text-primary pb-4">Designed For</div>
              <div className="text-lg pl-4 flex flex-col gap-2">
                <SheetClose asChild>
                  <Link href="/solicitors" className="text-lg font-medium">
                    Solicitors
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/barristers" className="text-lg font-medium">
                    Barristers
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <Link href="/students" className="text-lg font-medium">
                    Law Students
                  </Link>
                </SheetClose>
              </div>
            </div>
            <div>
              <div className="text-xl leading-none font-bold text-primary">
                <SheetClose asChild>
                  <Link href="/about">
                    About
                  </Link>
                </SheetClose>
              </div>
            </div>
          </nav>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant='secondary' size='lg' asChild>
                <Link href={'/'}>
                  Register
                </Link>
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button size='lg' asChild>
                <Link href={'/'}>
                  Sign In
                </Link>
              </Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}



export default function Header() {
  return (
    <header className="z-30 mt-2 w-full md:mt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-16 items-center justify-between gap-3 rounded-2xl bg-accent-foreground px-3 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit]">
          <div className="flex flex-1 items-center text-background text-2xl font-bold">
            <Link href={"/"}>
              <LogoMenu />
            </Link>
          </div>
          <NavigationMenuBar />
          <NavigationMenuMobile />
          <ul className="hidden md:flex flex-1 items-center justify-end gap-3">
            <li>
              <Button variant={'default'}>
                Sign In
              </Button>
            </li>
            <li>
              <Button variant={'secondary'}>
                Register
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header >
  );
}
