// Cloudflare Pages Function -- deploys automatically alongside the static
// site (this is a classic Cloudflare Pages project, confirmed live: the
// real custom domain www.litelinkerp.com is bound here, not to a separate
// Workers resource). Route: POST /api/contact.
//
// Replaces the original EmailJS integration (an unverified third-party
// account set up by whoever generated this template originally -- no way
// to confirm it was a real, owned account or where it actually sent mail).
// This calls Resend directly, server-side, so the API key never reaches
// the browser -- Resend's API key is a real secret, unlike EmailJS's
// public-key model, so it CANNOT be called directly from client-side JS
// the way the old integration did.
//
// Requires a Cloudflare Pages environment variable/secret named
// RESEND_API_KEY (Pages project -> Settings -> Environment variables,
// Production). Reuses the same verified Resend sender already proven
// working for the LiteLink ERP app itself (notifications@rigvedam-
// innovations.com) -- no new domain verification needed.

interface ContactPayload {
  first_name?: string;
  last_name?: string;
  from_email?: string;
  company?: string;
  message?: string;
}

interface Env {
  RESEND_API_KEY: string;
}

const NOTIFY_RECIPIENTS = ["info@litelinkerp.com", "mtyagi84@gmail.com"];
const FROM_ADDRESS = "LiteLink ERP Website <notifications@rigvedam-innovations.com>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  let body: ContactPayload;
  try {
    body = await context.request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body" }), { status: 400 });
  }

  const firstName = (body.first_name ?? "").trim();
  const lastName = (body.last_name ?? "").trim();
  const fromEmail = (body.from_email ?? "").trim();
  const company = (body.company ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!firstName || !fromEmail || !message) {
    return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
  }

  if (!context.env.RESEND_API_KEY) {
    return new Response(JSON.stringify({ error: "Email service not configured" }), { status: 500 });
  }

  const html = `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a">
    <h2 style="color:#1B3A6B">New Contact Form Submission</h2>
    <ul>
      <li><strong>Name:</strong> ${escapeHtml(firstName)} ${escapeHtml(lastName)}</li>
      <li><strong>Email:</strong> ${escapeHtml(fromEmail)}</li>
      <li><strong>Company:</strong> ${escapeHtml(company || "-")}</li>
    </ul>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
  </div>`;

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_ADDRESS,
      to: NOTIFY_RECIPIENTS,
      reply_to: fromEmail,
      subject: `New Contact Form Submission${company ? ` - ${company}` : ""}`,
      html,
    }),
  });

  if (!resendResponse.ok) {
    const errorText = await resendResponse.text();
    return new Response(JSON.stringify({ error: "Failed to send", detail: errorText }), { status: 502 });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
