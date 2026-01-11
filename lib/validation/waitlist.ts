import * as z from "zod"

export const waitlistSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  role: z.enum(["solicitor", "barrister", "student", "other"]).optional(),
})

export type WaitlistFormValues = z.infer<typeof waitlistSchema>
