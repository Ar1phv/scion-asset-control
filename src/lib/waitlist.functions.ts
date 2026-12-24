import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { waitlistSchema } from "./waitlist.schema";

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((d) => waitlistSchema.parse(d))
  .handler(async ({ data }) => {
    const { email, walletAddress, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("waitlist_signups").insert({
      id,
      email,
      wallet_address: walletAddress ? walletAddress : null,
    });
    if (error) {
      // Already on the list: tell the visitor it worked, send no second email.
      if (error.code === "23505") return { ok: true as const };
      console.error("waitlist insert failed", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New Scion waitlist signup",
        text: `Email: ${email}\nWallet address: ${walletAddress || "Not given"}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `waitlist-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
