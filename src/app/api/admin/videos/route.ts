import { NextResponse } from "next/server";
import { deleteAIVideo, listAIVideos, upsertAIVideo } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { aiVideoSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ aiVideos: listAIVideos() });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = aiVideoSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid AI video data",
      parsed.error.flatten()
    );
  }

  const saved = upsertAIVideo({
    ...parsed.data,
    id: parsed.data.id || "",
  });
  return NextResponse.json({ aiVideo: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("AI video id required");
  deleteAIVideo(id);
  return NextResponse.json({ ok: true });
}
