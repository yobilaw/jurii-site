import type { NextConfig } from "next"

const nextConfig: NextConfig = {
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
