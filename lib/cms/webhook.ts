// Verifies `X-Alinspired-Signature: t=<unix>,v1=<hex HMAC-SHA256 of "<t>.<body>">`.
import { createHmac, timingSafeEqual } from "node:crypto"

export function verifySignature(
  secret: string,
  header: string | null,
  body: string,
  now = Date.now(),
): boolean {
  if (!header) return false
  const parts = header.split(",").map((part) => part.trim().split("="))
  const t = parts.find(([key]) => key === "t")?.[1]
  if (!t || !/^\d+$/.test(t) || Math.abs(now / 1000 - Number(t)) > 300) return false
  const expected = createHmac("sha256", secret).update(`${t}.${body}`).digest()
  return parts.some(([key, value]) => {
    if (key !== "v1" || !/^[0-9a-f]{64}$/.test(value ?? "")) return false
    return timingSafeEqual(Buffer.from(value, "hex"), expected)
  })
}
