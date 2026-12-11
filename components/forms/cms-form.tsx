"use client"

import Link from "next/link"
import { useActionState, useId } from "react"
import { type FormState, submitForm } from "@/app/actions/submit-form"
import type { CmsForm as Form, FormField } from "@/lib/cms/types"
import { cn } from "@/lib/utils"

const control =
  "w-full rounded-lg border border-input bg-white px-3.5 text-[15px] text-ink placeholder:text-muted-foreground"

export function CmsForm({ form, variant = "card" }: { form: Form; variant?: "card" | "inline" }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    submitForm.bind(null, form.key),
    { status: "idle", message: "" },
  )
  const id = useId()
  const inline = variant === "inline"

  if (state.status === "ok") {
    return (
      <output
        className={cn(
          "block font-semibold",
          inline ? "text-white" : "rounded-xl bg-muted p-6 text-ink",
        )}
      >
        {state.message}
      </output>
    )
  }

  const honeypot = form.honeypot_field && (
    <input
      type="text"
      name={form.honeypot_field}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute -left-[9999px]"
    />
  )
  const message = state.status === "error" && (
    <p role="alert" className={cn("text-sm", inline ? "text-white" : "text-destructive")}>
      {state.message}
    </p>
  )

  if (inline) {
    const field = form.fields.fields[0]
    if (!field) return null
    return (
      <form action={action} className="flex max-w-sm flex-col gap-2">
        {honeypot}
        <label htmlFor={`${id}-${field.name}`} className="text-[13px] font-semibold text-white">
          {form.title}
        </label>
        <div className="flex gap-2">
          <input
            id={`${id}-${field.name}`}
            name={field.name}
            type={field.type}
            required={field.required}
            placeholder={field.placeholder}
            defaultValue={state.values?.[field.name]}
            className="h-11 min-w-0 flex-1 rounded-lg border border-ink-line bg-ink-soft px-3.5 text-sm text-white placeholder:text-mist"
          />
          <button
            type="submit"
            disabled={pending}
            className="h-11 rounded-lg bg-white px-4 text-sm font-semibold text-ink disabled:opacity-60"
          >
            {form.submit_label}
          </button>
        </div>
        {message}
      </form>
    )
  }

  return (
    <form action={action} className="flex flex-wrap gap-5">
      {honeypot}
      {form.fields.fields.map((field) => (
        <Field
          key={field.id}
          field={field}
          id={`${id}-${field.name}`}
          value={state.values?.[field.name]}
          errors={state.errors?.[field.name]}
        />
      ))}
      <div className="flex w-full flex-col items-start gap-3">
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 rounded-lg bg-violet px-6 font-semibold text-white hover:bg-violet-deep disabled:opacity-60"
        >
          {pending ? "Sending…" : form.submit_label}
        </button>
        {message}
        <p className="text-sm text-muted-foreground">
          See our{" "}
          <Link href="/legal/privacy-policy" className="text-violet underline">
            privacy policy
          </Link>{" "}
          for how we use your details.
        </p>
      </div>
    </form>
  )
}

function Field({
  field,
  id,
  value,
  errors,
}: {
  field: FormField
  id: string
  value?: string
  errors?: string[]
}) {
  const error = errors?.length ? (
    <span id={`${id}-error`} className="text-sm text-destructive">
      {errors.join(" ")}
    </span>
  ) : null
  const shared = {
    id,
    name: field.name,
    required: field.required,
    "aria-invalid": errors?.length ? true : undefined,
    "aria-describedby": errors?.length ? `${id}-error` : undefined,
  }

  if (field.type === "hidden") return <input type="hidden" name={field.name} />

  if (field.type === "checkbox") {
    return (
      <div className="flex w-full flex-col gap-1">
        <label htmlFor={id} className="flex min-h-8 items-start gap-2.5 text-[15px]">
          <input
            {...shared}
            type="checkbox"
            defaultChecked={Boolean(value)}
            className="mt-0.5 size-[18px] accent-violet"
          />
          {field.label}
        </label>
        {error}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        field.type === "textarea" ? "w-full" : "flex-[1_1_240px]",
      )}
    >
      <label htmlFor={id} className="text-sm font-semibold">
        {field.label}
      </label>
      {field.type === "textarea" ? (
        <textarea {...shared} rows={4} defaultValue={value} className={cn(control, "py-3")} />
      ) : field.type === "select" ? (
        <select {...shared} key={value} defaultValue={value ?? ""} className={cn(control, "h-12")}>
          <option value="" disabled>
            Choose one
          </option>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type={field.type}
          placeholder={field.placeholder}
          defaultValue={value}
          className={cn(control, "h-12")}
        />
      )}
      {error}
    </div>
  )
}
