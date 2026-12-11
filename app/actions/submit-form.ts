"use server"

import { headers } from "next/headers"
import { after } from "next/server"
import { acknowledge } from "@/lib/acknowledge"
import { cmsConfigured, cmsFetch } from "@/lib/cms/client"
import { getForm } from "@/lib/cms/content"

export type FormState = {
  status: "idle" | "ok" | "error"
  message: string
  errors?: Record<string, string[]>
  /** What was typed, so a failed submit does not clear the form. */
  values?: Record<string, string>
}

export async function submitForm(
  key: string,
  _previous: FormState,
  data: FormData,
): Promise<FormState> {
  const form = await getForm(key)
  if (!form) return { status: "error", message: "This form is not available." }

  // Only send the fields the form defines.
  const values: Record<string, string> = {}
  const payload: Record<string, string | boolean> = {}
  for (const field of form.fields.fields) {
    const value = String(data.get(field.name) ?? "")
    values[field.name] = value
    payload[field.name] = field.type === "checkbox" ? value !== "" : value
  }
  if (form.honeypot_field) {
    payload[form.honeypot_field] = String(data.get(form.honeypot_field) ?? "")
  }

  const closed: FormState = {
    status: "error",
    message: "This form is not open yet. Please try again soon.",
    values,
  }
  if (!cmsConfigured) return closed

  try {
    const visitorIp = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim()
    const res = await cmsFetch(`/forms/${encodeURIComponent(key)}/submit`, {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        ...(visitorIp ? { "X-Visitor-IP": visitorIp } : {}),
      },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      const trapped = Boolean(form.honeypot_field && payload[form.honeypot_field])
      const email = payload.email
      if (!trapped && typeof email === "string") after(() => acknowledge(email))
      return { status: "ok", message: form.success_message }
    }
    if (res.status === 404) return closed
    const body = (await res.json().catch(() => null)) as {
      errors?: Record<string, string[]>
    } | null
    return { status: "error", message: form.error_message, errors: body?.errors, values }
  } catch (error) {
    console.error("form submit failed", error instanceof Error ? error.message : error)
    return { status: "error", message: form.error_message, values }
  }
}
