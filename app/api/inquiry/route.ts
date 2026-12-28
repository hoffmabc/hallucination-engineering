const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type InquiryBody = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
  website?: unknown;
};

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function mailtoFallback(toEmail: string) {
  return Response.json({
    ok: true,
    mode: "mailto_fallback",
    fallbackEmail: toEmail,
  });
}

export async function POST(request: Request) {
  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const honeypot = asTrimmedString(body.website);
  if (honeypot) {
    return Response.json({ ok: true });
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email);
  const company = asTrimmedString(body.company);
  const message = asTrimmedString(body.message);

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: "Name, email, and project details are required." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email) || name.length > 120 || message.length > 4000) {
    return Response.json(
      { ok: false, error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const toEmail = process.env.INQUIRY_TO_EMAIL || "hello@hallucinationengineering.com";
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return mailtoFallback(toEmail);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.INQUIRY_FROM_EMAIL ||
          "Hallucination Engineering <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `Project inquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          company ? `Company / Project: ${company}` : null,
          "",
          message,
        ]
          .filter((line) => line !== null)
          .join("\n"),
      }),
    });

    if (!response.ok) {
      return mailtoFallback(toEmail);
    }

    return Response.json({ ok: true });
  } catch {
    return mailtoFallback(toEmail);
  }
}
