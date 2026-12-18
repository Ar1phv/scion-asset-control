import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100, "Keep this under 100 characters"),
  email: z.string().trim().email("Enter a valid work email").max(255),
  organisation: z
    .string()
    .trim()
    .min(1, "Enter your organisation")
    .max(150, "Keep this under 150 characters"),
  teamSize: z.string().trim().max(40).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(2000, "Keep this under 2,000 characters"),
  // Hidden field a person leaves empty.
  website: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
