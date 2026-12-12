import { validateContact, type ContactPayload } from "../../lib/contact";

/**
 * Contact form endpoint.
 *
 * Sends the message by email through Resend's HTTP API (no SDK needed).
 * Required environment variables (see .env.example):
 *   RESEND_API_KEY      – API key from https://resend.com
 *   CONTACT_TO_EMAIL    – inbox that receives messages
 * Optional:
 *   CONTACT_FROM_EMAIL  – verified sender, defaults to Resend's test sender
 *
 * When not configured it returns 503 so the form shows an honest error
 * (with a direct-email fallback) instead of a fake success message.
 */
export async function POST(request: Request) {
  let body: Partial<ContactPayload> & { company?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return Response.json({ ok: true });
  }

  const payload: ContactPayload = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    subject: String(body.subject ?? ""),
    message: String(body.message ?? ""),
  };

  const errors = validateContact(payload);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return Response.json(
      { error: "The contact form isn't available right now." },
      { status: 503 }
    );
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const name = payload.name.trim();
  const email = payload.email.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${payload.subject.trim()}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${payload.message.trim()}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Contact form: email provider responded with", response.status, await response.text());
      return Response.json(
        { error: "Your message couldn't be sent. Please try again." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Contact form: request to email provider failed", error);
    return Response.json(
      { error: "Your message couldn't be sent. Please try again." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
