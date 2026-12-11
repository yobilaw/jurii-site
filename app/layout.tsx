import type { Metadata } from "next"
import { JetBrains_Mono, TASA_Orbiter } from "next/font/google"
import { draftMode } from "next/headers"
import type { ReactNode } from "react"
import { CookieConsent } from "@/components/consent/cookie-consent"
import { KEY as CONSENT_KEY } from "@/components/consent/store"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { JsonLd } from "@/components/site/json-ld"
import { getFooter, getForm, getMenu, getSettings } from "@/lib/cms/content"
import { linkHref } from "@/lib/cms/links"
import { siteUrl } from "@/lib/site-url"
import { organization } from "@/lib/structured-data"
import { cn } from "@/lib/utils"
import "./globals.css"

const tasa = TASA_Orbiter({ subsets: ["latin"], variable: "--font-tasa", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings()
  return {
    metadataBase: new URL(siteUrl),
    title: { default: settings.seo_title, template: `%s · ${settings.display_name}` },
    description: settings.seo_description,
    openGraph: { siteName: settings.display_name, locale: "en_GB", type: "website" },
    // Preview deployments must not be indexed.
    robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [menu, footer, settings, newsletter] = await Promise.all([
    getMenu(),
    getFooter(),
    getSettings(),
    getForm("newsletter"),
  ])
  const links = menu.items.flatMap((item) => {
    const href = linkHref(item)
    return href ? [{ label: item.label, href }] : []
  })
  const { isEnabled: preview } = await draftMode()

  return (
    <html lang="en-GB" className={cn(tasa.variable, mono.variable)} suppressHydrationWarning>
      <head>
        <script
          // Runs before the first paint: no cookie banner for someone who has chosen.
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed string
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("${CONSENT_KEY}"))document.documentElement.dataset.consent="set"}catch(e){}`,
          }}
        />
      </head>
      <body className="overflow-x-hidden font-sans antialiased">
        {preview && (
          <p className="bg-mint px-4 py-2 text-center text-sm font-semibold text-ink">
            Previewing a draft.{" "}
            <a href="/api/exit-preview" className="underline">
              Exit preview
            </a>
          </p>
        )}
        <JsonLd data={organization(settings.display_name)} />
        <Header links={links} />
        <main>{children}</main>
        <Footer columns={footer} settings={settings} newsletter={newsletter} />
        <CookieConsent />
      </body>
    </html>
  )
}
