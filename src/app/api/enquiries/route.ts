import { NextResponse } from "next/server";
import {
  createEnquiry,
  deleteEnquiry,
  getSiteSettings,
  listEnquiries,
  updateEnquiry,
} from "@/lib/db";
import { enquirySchema } from "@/lib/validation";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { sendEnquiryNotification } from "@/lib/mailer";
import type { EnquiryStatus } from "@/types/agency";

// Simple sliding-window rate limiter per IP for spam protection
const rateWindowMs = 60_000;
const maxSubmissionsPerWindow = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter(
    (t) => now - t < rateWindowMs
  );
  if (timestamps.length >= maxSubmissionsPerWindow) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ enquiries: listEnquiries() });
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return badRequest(
        parsed.error.issues[0]?.message || "Please check your enquiry fields",
        parsed.error.flatten()
      );
    }

    const { website: _honeypot, services, service, ...rest } = parsed.data;
    const normalizedServices =
      services.length > 0
        ? services
        : service
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);

    const created = createEnquiry({
      ...rest,
      services: normalizedServices,
      service: normalizedServices.join(", "),
    });

    const settings = getSiteSettings();
    const emailResult = await sendEnquiryNotification(
      created,
      settings.contactEmail
    );

    return NextResponse.json(
      {
        ok: true,
        enquiry: created,
        notification: emailResult.mode,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const id = typeof body.id === "string" ? body.id : "";
  if (!id) return badRequest("Enquiry id is required");

  const validStatuses: EnquiryStatus[] = [
    "new",
    "contacted",
    "in_progress",
    "converted",
    "closed",
  ];
  const status = validStatuses.includes(body.status) ? body.status : undefined;
  const notes = typeof body.notes === "string" ? body.notes : undefined;

  const updated = updateEnquiry(id, { status, notes });
  if (!updated) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }
  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") || "";
  if (!id) return badRequest("Enquiry id is required");
  deleteEnquiry(id);
  return NextResponse.json({ ok: true });
}
