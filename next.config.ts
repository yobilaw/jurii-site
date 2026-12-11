import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Always put the title and description in <head>, rather than streaming them
  // into the body when the CMS is slow to answer.
  htmlLimitedBots: /.*/,
  // Addresses used by the previous site.
  async redirects() {
    return [
      { source: "/join-waitlist", destination: "/founding-members", permanent: true },
      { source: "/request-demo", destination: "/demo", permanent: true },
      { source: "/privacy", destination: "/legal/privacy-policy", permanent: true },
    ]
  },
}

export default nextConfig
