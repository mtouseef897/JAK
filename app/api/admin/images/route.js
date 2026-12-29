import { NextResponse } from "next/server";

import { IMAGE_DIRS } from "@/lib/admin/registry";
import { fail } from "@/lib/admin/respond";
import { listDirectory } from "@/lib/admin/storage";

export const dynamic = "force-dynamic";

const IMAGE = /\.(png|jpe?g|webp|gif|avif|svg)$/i;

export async function GET() {
  try {
    const lists = await Promise.all(
      IMAGE_DIRS.map(async (dir) =>
        (await listDirectory(dir))
          .filter((name) => IMAGE.test(name))
          .map((name) => `/${dir.replace(/^public\//, "")}/${name}`)
      )
    );
    // Newest uploads first, then the theme images.
    return NextResponse.json({ images: [...lists[1].reverse(), ...lists[0]] });
  } catch (error) {
    return fail(error);
  }
}
