import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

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

const DATA_FILE = path.join(process.cwd(), "data", "inquiries.json");

async function readInquiries(): Promise<Inquiry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Inquiry[];
  } catch {
    return [];
  }
}

async function appendInquiry(inquiry: Inquiry): Promise<void> {
  const list = await readInquiries();
  list.push(inquiry);
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Record<string, unknown>;
    const { type, name, phone, email, destination } = body;
    const university = typeof body.university === "string" ? body.university : "";
    const program    = typeof body.program    === "string" ? body.program    : "";
    const message    = typeof body.message    === "string" ? body.message    : "";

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
      name:        name.trim(),
      phone:       phone.trim(),
      email:       email.trim(),
      destination,
      university:  university.trim(),
      program:     program.trim(),
      message:     message.trim(),
      submittedAt: new Date().toISOString(),
    };

    await appendInquiry(inquiry);
    return NextResponse.json({ success: true, id });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
