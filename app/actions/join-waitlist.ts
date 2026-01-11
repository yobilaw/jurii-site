// app/actions/join-waitlist.ts
"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function joinWaitlist(email: string, role?: string) {
  await resend.emails.send({
    from: "Jurii <waitlist@jurii.io>",
    to: ["ali@alikazai.com"], // your inbox
    subject: "New Jurii waitlist request",
    text: `
New waitlist request

Email: ${email}
Role: ${role ?? "Not specified"}
    `,
  })
}
