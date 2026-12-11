import "server-only"

/**
 * Tells someone their form arrived. Off unless both variables are set. The text
 * is fixed: nothing typed into the form is repeated, so the form cannot be used
 * to send a stranger a message.
 */
export async function acknowledge(to: string) {
  const key = process.env.RESEND_API_KEY
  const from = process.env.FORM_REPLY_FROM
  if (!key || !from) return
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: "We have your message",
        text: "Thank you for getting in touch with Jurii. We have your message and will reply soon.\n\nIf you did not send it, you can ignore this email.\n\nJurii",
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) console.error("acknowledgement email failed", res.status)
  } catch (error) {
    console.error("acknowledgement email failed", error instanceof Error ? error.message : error)
  }
}
