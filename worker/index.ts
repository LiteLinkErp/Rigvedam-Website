// Explicit Worker entry point (see wrangler.jsonc's own comment for why
// this replaces wrangler's auto-detect/auto-rewrite deploy path, and why
// it also replaces the Pages-Functions-style `functions/` directory --
// that convention belongs to `wrangler pages deploy`, not the plain
// `wrangler deploy` this project's build actually runs).

interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY: string;
}

const APP_BASE_URL = "https://sakal-erp.mtyagi84.workers.dev";
const NOTIFY_RECIPIENTS = ["info@litelinkerp.com", "mtyagi84@gmail.com"];
const FROM_ADDRESS = "LiteLink ERP Website <notifications@rigvedam-innovations.com>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  let body: { first_name?: string; last_name?: string; from_email?: string; company?: string; message?: string };
  try {
    body = await request.json();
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

  if (!env.RESEND_API_KEY) {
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
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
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
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact" && request.method === "POST") {
      return handleContact(request, env);
    }

    // Belt-and-suspenders with public/_redirects -- handled explicitly
    // here too since this Worker now owns every request before assets.
    if (url.pathname === "/login") {
      return Response.redirect(`${APP_BASE_URL}/#/login`, 302);
    }
    if (url.pathname === "/register") {
      return Response.redirect(`${APP_BASE_URL}/#/register`, 302);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
