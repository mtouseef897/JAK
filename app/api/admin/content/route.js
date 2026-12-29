import { NextResponse } from "next/server";

import { isEditablePath } from "@/lib/admin/registry";
import { badRequest, fail } from "@/lib/admin/respond";
import { readText, writeFile } from "@/lib/admin/storage";

export const dynamic = "force-dynamic";

const MAX_BYTES = 512 * 1024;

export async function GET(request) {
  const repoPath = request.nextUrl.searchParams.get("path");
  if (!isEditablePath(repoPath)) return badRequest("That file can't be edited here");
  try {
    const { text, sha } = await readText(repoPath);
    return NextResponse.json({ path: repoPath, sha, content: JSON.parse(text) });
  } catch (error) {
    if (error instanceof SyntaxError) return badRequest("The file isn't valid JSON");
    return fail(error);
  }
}

export async function PUT(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid request");
  }
  const { path: repoPath, sha, content, message } = body || {};
  if (!isEditablePath(repoPath)) return badRequest("That file can't be edited here");
  if (!sha) return badRequest("Missing file version; reload the file");
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return badRequest("Content must be an object");
  }

  const text = `${JSON.stringify(content, null, 2)}\n`;
  if (Buffer.byteLength(text) > MAX_BYTES) return badRequest("The content is too large");

  const summary = String(message || "").replace(/\s+/g, " ").trim().slice(0, 120);
  try {
    const result = await writeFile(repoPath, text, {
      sha,
      message: `Admin: ${summary || `update ${repoPath}`}`,
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return fail(error);
  }
}
