// POST /api/subscribe
// Upserts a contact into SendGrid Marketing Contacts with:
//   - email
//   - first_name
//   - archetype tag (PRISONER | SEEKER | SOVEREIGN) as a custom field
// and (optionally) adds them to a contact list.
//
// Required env: SENDGRID_API_KEY
// Optional env: SENDGRID_LIST_ID, SENDGRID_ARCHETYPE_FIELD_ID
// See .env.example for how to obtain each value.

const VALID_TAGS = ["PRISONER", "SEEKER", "SOVEREIGN"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { firstName, email, archetype } = req.body || {};

  // ─── Validate input ───────────────────────────────────────────────
  if (!firstName || !String(firstName).trim()) {
    return res.status(400).json({ error: "First name is required." });
  }
  if (!email || !EMAIL_RE.test(String(email).trim())) {
    return res.status(400).json({ error: "A valid email address is required." });
  }
  if (!VALID_TAGS.includes(archetype)) {
    return res.status(400).json({ error: "Invalid archetype tag." });
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    console.error("SENDGRID_API_KEY is not set.");
    return res.status(500).json({ error: "Email service is not configured." });
  }

  const listId = process.env.SENDGRID_LIST_ID;
  const archetypeFieldId = process.env.SENDGRID_ARCHETYPE_FIELD_ID;

  // ─── Build the contact payload ────────────────────────────────────
  const contact = {
    email: String(email).trim().toLowerCase(),
    first_name: String(firstName).trim(),
  };
  if (archetypeFieldId) {
    contact.custom_fields = { [archetypeFieldId]: archetype };
  }

  const body = { contacts: [contact] };
  if (listId) {
    body.list_ids = [listId];
  }

  // ─── Upsert via SendGrid Marketing API ────────────────────────────
  try {
    const sg = await fetch("https://api.sendgrid.com/v3/marketing/contacts", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (sg.status >= 400) {
      const detail = await sg.text();
      console.error("SendGrid error:", sg.status, detail);
      return res.status(502).json({ error: "Could not save your details. Please try again." });
    }

    // SendGrid returns 202 Accepted with a job_id; the upsert is async on their side.
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("subscribe handler failed:", err);
    return res.status(500).json({ error: "Unexpected error. Please try again." });
  }
}
