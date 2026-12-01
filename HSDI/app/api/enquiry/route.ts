// Receives enquiries from the homepage form.
// If ENQUIRY_WEBHOOK_URL is set (for example an n8n webhook), the enquiry is
// forwarded there so the automation can send the instant reply, booking link
// and reminders. Without it the form still works and the enquiry is logged.

type Enquiry = {
  name?: string;
  phone?: string;
  email?: string;
  treatment?: string;
  message?: string;
  consent?: string;
  company?: string; // spam trap
};

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Enquiry;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // A filled spam trap means a bot: pretend it worked and drop it.
  if (clean(body.company)) return Response.json({ ok: true });

  const enquiry = {
    name: clean(body.name, 120),
    phone: clean(body.phone, 40),
    email: clean(body.email, 200),
    treatment: clean(body.treatment, 80),
    message: clean(body.message, 2000),
    consent: body.consent === "yes",
    source: "46-harley-street website",
    receivedAt: new Date().toISOString(),
  };

  if (!enquiry.name || !enquiry.phone || !/^\S+@\S+\.\S+$/.test(enquiry.email) || !enquiry.consent) {
    return Response.json({ ok: false, error: "Please fill in your name, phone, email and consent." }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    }).catch(() => null);
    if (!res || !res.ok) {
      return Response.json({ ok: false, error: "Could not deliver enquiry" }, { status: 502 });
    }
  } else {
    console.log("New enquiry (no ENQUIRY_WEBHOOK_URL set):", enquiry.treatment, enquiry.receivedAt);
  }

  return Response.json({ ok: true });
}
