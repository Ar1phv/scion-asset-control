import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { enquirySchema } from "./enquiry.schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, organisation, teamSize, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enterprise_enquiries").insert({
      id,
      name,
      email,
      organisation,
      team_size: teamSize ? teamSize : null,
      message,
    });
    if (error) {
      console.error("enterprise enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New Scion enterprise enquiry",
        text: `Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation}\nTeam size: ${teamSize || "Not given"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enterprise-enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
