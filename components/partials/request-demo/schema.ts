// app/request-demo/schema.ts
import * as z from "zod"

export const requestDemoSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid work email"),
  role: z.enum(["solicitor", "barrister", "student", "other"]),
  organisation: z.string().optional(),
  jurisdiction: z.string().optional(),
  message: z.string().max(500).optional(),
})

export type RequestDemoFormValues = z.infer<typeof requestDemoSchema>
