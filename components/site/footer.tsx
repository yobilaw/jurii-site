import Link from "next/link"
import { CookieSettingsButton } from "@/components/consent/settings-button"
import { CmsForm } from "@/components/forms/cms-form"
import { linkHref } from "@/lib/cms/links"
import type { FooterColumn, CmsForm as Form, SiteSettings } from "@/lib/cms/types"
import { Logo } from "./logo"
import { Container, SmartLink } from "./ui"

export function Footer({
  columns,
  settings,
  newsletter,
}: {
  columns: FooterColumn[]
  settings: SiteSettings
  newsletter: Form | null
}) {
  return (
    <footer className="bg-ink pt-16 pb-9 text-mist">
      <Container>
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-[2_1_280px] flex-col gap-5">
            <Link href="/" aria-label="Jurii home" className="text-white">
              <Logo className="h-9 w-[90px]" />
            </Link>
            <p className="max-w-xs text-[15px] leading-relaxed">
              The professional platform for legal collaboration. Starting in England and Wales.
            </p>
            {newsletter && <CmsForm form={newsletter} variant="inline" />}
          </div>
          {columns.map((column) => (
            <div key={column.id} className="flex flex-[1_1_150px] flex-col gap-3">
              {column.blocks.map((block) => {
                if (block.type === "title") {
                  return (
                    <h2 key={block.id} className="text-[13px] font-semibold text-white">
                      {block.text}
                    </h2>
                  )
                }
                if (block.type === "text") {
                  return (
                    <p key={block.id} className="whitespace-pre-line text-sm">
                      {block.text}
                    </p>
                  )
                }
                if (block.type === "link_list") {
                  return (
                    <ul key={block.id} className="flex flex-col gap-3 text-sm">
                      {block.items.map((item) => {
                        const href = linkHref(item)
                        return (
                          <li key={item.label}>
                            {href ? (
                              <SmartLink href={href} className="hover:text-white">
                                {item.label}
                              </SmartLink>
                            ) : (
                              item.label
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  )
                }
                return null
              })}
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-ink-line pt-6 text-[13px] leading-relaxed">
          <p className="max-w-3xl">{settings.regulatory_statement}</p>
          <ul className="flex flex-wrap gap-5">
            <li>
              <CookieSettingsButton />
            </li>
            {settings.social_links?.map((social) => (
              <li key={social.url}>
                <SmartLink href={social.url} className="hover:text-white">
                  {social.label ?? social.platform}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}
