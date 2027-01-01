import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please double-check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey || !toEmail) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please add RESEND_API_KEY and CONTACT_TO_EMAIL to your .env.local file.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, subject, message } = parsed.data;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject}`,
      text: [
        `New message from your portfolio website`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject / Role: ${subject}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="background-color:#0a0a0a;color:#f4f4f5;font-family:Inter,system-ui,-apple-system,sans-serif;padding:32px;border-radius:12px;max-width:600px;margin:0 auto;border:1px solid rgba(255,255,255,0.12);">
          <p style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#c8ff3d;margin:0 0 12px;">
            New Portfolio Inquiry
          </p>
          <h1 style="font-size:22px;font-weight:600;margin:0 0 24px;color:#f4f4f5;">
            ${safeSubject}
          </h1>
          <table style="width:100%;border-collapse:collapse;margin-bottom:24px;border-top:1px solid rgba(255,255,255,0.1);border-bottom:1px solid rgba(255,255,255,0.1);">
            <tr>
              <td style="padding:12px 0;color:#a1a1aa;font-size:12px;width:120px;">From</td>
              <td style="padding:12px 0;color:#f4f4f5;font-size:14px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:12px 0;color:#a1a1aa;font-size:12px;border-top:1px solid rgba(255,255,255,0.06);">Email</td>
              <td style="padding:12px 0;color:#f4f4f5;font-size:14px;border-top:1px solid rgba(255,255,255,0.06);">
                <a href="mailto:${safeEmail}" style="color:#c8ff3d;text-decoration:none;">${safeEmail}</a>
              </td>
            </tr>
          </table>
          <p style="font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#a1a1aa;margin:0 0 8px;">Message</p>
          <div style="font-size:15px;line-height:1.65;color:#e4e4e7;background-color:#141414;padding:20px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);">
            ${safeMessage}
          </div>
          <p style="font-size:11px;color:#71717a;margin:24px 0 0;">
            Reply directly to this email to respond to ${safeName}.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend delivery error:", error);
      return NextResponse.json(
        { error: "Unable to send your message right now. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, id: data?.id ?? null },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong while sending your message. Please try again." },
      { status: 500 }
    );
  }
}
