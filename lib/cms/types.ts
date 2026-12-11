import type { Block, Media } from "./blocks"

export type { Block, Media }

export type Page = {
  slug: string
  title: string
  seo_title: string
  seo_description: string
  excerpt?: string
  published_at?: string | null
  updated_at?: string
  og_image?: Media | null
  content: { version: number; blocks: Block[] }
}

export type Post = Page & {
  featured_image?: Media | null
  categories?: { id: string; name: string; slug: string }[]
}

export type LinkItem = {
  label: string
  destination_type: "internal" | "external" | "anchor" | "placeholder" | "email" | "phone"
  destination_value: string | null
  open_in_new_tab: boolean
}

export type Menu = { key: string; label: string; items: LinkItem[] }

export type FooterBlock =
  | { id: string; type: "title"; text: string }
  | { id: string; type: "link_list"; items: LinkItem[] }
  | { id: string; type: "text"; text: string }
  | { id: string; type: "image"; media_id: string; alt: string; media?: Media | null }

export type FooterColumn = { id: string; blocks: FooterBlock[] }

export type SiteSettings = {
  display_name: string
  legal_name: string
  seo_title: string
  seo_description: string
  primary_email: string
  primary_phone: string
  regulatory_statement: string
  social_links: { platform: string; url: string; label?: string }[]
  logo?: Media | null
  og_image?: Media | null
}

export type FormField = {
  id: string
  type: string
  name: string
  label?: string
  placeholder?: string
  required?: boolean
  options?: { label: string; value: string }[]
}

export type CmsForm = {
  key: string
  title: string
  description: string
  submit_label: string
  success_message: string
  error_message: string
  honeypot_field?: string
  fields: { version: number; fields: FormField[] }
}
