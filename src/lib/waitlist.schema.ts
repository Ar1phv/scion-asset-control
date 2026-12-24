import { z } from "zod";

const EVM = /^0x[a-fA-F0-9]{40}$/;
const TRON = /^T[1-9A-HJ-NP-Za-km-z]{33}$/;

export const waitlistSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(255),
  // Optional. A public address only: EVM (0x…) or Tron (T…).
  walletAddress: z
    .string()
    .trim()
    .max(100)
    .optional()
    .refine((v) => !v || EVM.test(v) || TRON.test(v), "Enter a valid wallet address, or leave this blank"),
  // Hidden field a person leaves empty.
  website: z.string().max(200).optional(),
});
