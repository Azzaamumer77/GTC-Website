import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

/**
 * Website inquiry → CRM lead.
 *
 * Primary path : POST {LARAVEL_API_URL}/public/enquiry  (creates a Lead in the CRM)
 * Safety net   : if the CRM is unreachable, the inquiry is appended to
 *                data/inquiries.json so a lead is never silently lost.
 */

type Inquiry = {
  id:          string;
  type:        "contact" | "consultation";
  name:        string;
  phone:       string;
  email:       string;
  destination: string;
  university:  string;
  program:     string;
  message:     string;
  submittedAt: string;
};

const CRM_API   = process.env.LARAVEL_API_URL ?? "http://localhost/laravel-dummy/public/api/v1";
const DATA_FILE = path.join(process.cwd(), "data", "inquiries.json");

/* ── Simple in-memory rate limit: 5 submissions / 10 min / IP ───────── */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS  = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now    = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_HITS;
}

async function saveLocally(inquiry: Inquiry): Promise<void> {
  let list: Inquiry[] = [];
  try {
    list = JSON.parse(await fs.readFile(DATA_FILE, "utf-8")) as Inquiry[];
  } catch { /* first write */ }
  list.push(inquiry);
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
}

async function sendToCrm(i: Inquiry): Promise<boolean> {
  const details = [
    i.type === "consultation" ? "Free consultation request" : "Contact form",
    i.university && `University: ${i.university}`,
    i.program    && `Program: ${i.program}`,
    i.message,
  ].filter(Boolean).join("\n");

  try {
    const res = await fetch(`${CRM_API}/public/enquiry`, {
      method:  "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        full_name:           i.name,
        phone:               i.phone.slice(0, 30),
        email:               i.email,
        country_of_interest: i.destination === "Not sure yet" ? null : i.destination,
        message:             details.slice(0, 1000),
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await req.json() as Record<string, unknown>;

    /* Honeypot: real users never fill this hidden field. Pretend success to bots. */
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ success: true });
    }

    const { type, name, phone, email, destination } = body;
    const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

    if (
      typeof name !== "string" || !name.trim() ||
      typeof phone !== "string" || !phone.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof destination !== "string" || !destination
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }
    if (type !== "contact" && type !== "consultation") {
      return NextResponse.json({ error: "Invalid inquiry type" }, { status: 400 });
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const inquiry: Inquiry = {
      id,
      type,
      name:        str(name, 255),
      phone:       str(phone, 30),
      email:       str(email, 255),
      destination: str(destination, 100),
      university:  str(body.university, 255),
      program:     str(body.program, 255),
      message:     str(body.message, 800),
      submittedAt: new Date().toISOString(),
    };

    if (await sendToCrm(inquiry)) {
      return NextResponse.json({ success: true, id });
    }

    /* CRM unreachable → keep the lead locally so it can be re-imported */
    await saveLocally(inquiry);
    console.error("[inquiries] CRM unreachable — saved to data/inquiries.json", id);
    return NextResponse.json({ success: true, id, queued: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
