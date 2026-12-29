import { NextResponse } from "next/server";

import { UPLOADS_DIR } from "@/lib/admin/registry";
import { badRequest, fail } from "@/lib/admin/respond";
import { writeFile } from "@/lib/admin/storage";

export const dynamic = "force-dynamic";

// Kept under the ~4.5 MB request limit of serverless hosts such as Vercel.
const MAX_BYTES = 4 * 1024 * 1024;

// SVG is left out on purpose: it can carry scripts.
const TYPES = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

function hasImageSignature(bytes, ext) {
  const ascii = (start, end) => String.fromCharCode(...bytes.subarray(start, end));
  switch (ext) {
    case "png":
      return bytes[0] === 0x89 && ascii(1, 4) === "PNG";
    case "jpg":
      return bytes[0] === 0xff && bytes[1] === 0xd8;
    case "gif":
      return ascii(0, 4) === "GIF8";
    case "webp":
      return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "avif":
      return ascii(4, 8) === "ftyp";
    default:
      return false;
  }
}

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return badRequest("Send the image as a file upload");
  }
  const file = form.get("file");
  if (!file || typeof file === "string") return badRequest("No file received");

  const ext = TYPES[file.type];
  if (!ext) return badRequest("Use a PNG, JPG, WebP, GIF or AVIF image");
  if (file.size > MAX_BYTES) return badRequest("Images must be 4 MB or smaller");

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!hasImageSignature(bytes, ext)) return badRequest("That file isn't a valid image");

  const base =
    String(file.name || "image")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "image";
  const name = `${Date.now().toString(36)}-${base}.${ext}`;

  try {
    await writeFile(`${UPLOADS_DIR}/${name}`, Buffer.from(bytes), {
      sha: null,
      message: `Admin: upload image ${name}`,
    });
    return NextResponse.json({ ok: true, url: `/uploads/${name}` });
  } catch (error) {
    return fail(error);
  }
}
