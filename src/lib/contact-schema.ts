import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(80, "Name must be under 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be under 120 characters."),
  subject: z
    .string()
    .trim()
    .min(3, "Please specify a subject or role.")
    .max(120, "Subject must be under 120 characters."),
  message: z
    .string()
    .trim()
    .min(12, "Please share a brief message (at least 12 characters).")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
