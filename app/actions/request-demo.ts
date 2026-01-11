// app/actions/request-demo.ts
"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

type RequestDemoInput = {
  name: string
  email: string
  role: string
  organisation?: string
  jurisdiction?: string
  message?: string
}

export async function requestDemo(input: RequestDemoInput) {
  const { name, email, role, organisation, jurisdiction, message } = input

  await resend.emails.send({
    from: "Jurii <demo@jurii.io>",
    to: ["ali@alikazai.com"],
    subject: "New Jurii demo request",
    text: `
New demo request

Name: ${name}
Email: ${email}
Role: ${role}
Organisation: ${organisation || "Not provided"}
Jurisdiction: ${jurisdiction || "Not provided"}

Message:
${message || "No message provided"}
    `.trim(),
  })
}
