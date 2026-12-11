// Cache-tag names. They must match the ones the Alinspired webhook sends.
export const tags = {
  page: (slug: string) => `page:${slug}`,
  pages: "pages",
  post: (slug: string) => `post:${slug}`,
  posts: "posts",
  menu: (key: string) => `menu:${key}`,
  footer: "footer",
  settings: "settings",
  form: (key: string) => `form:${key}`,
}
