import { NextResponse } from "next/server";

import { PAGE_FILES, SERVICES_DIR, servicePath } from "@/lib/admin/registry";
import { fail } from "@/lib/admin/respond";
import { listDirectory, storageMode } from "@/lib/admin/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const names = await listDirectory(SERVICES_DIR);
    const services = names
      .filter((name) => name.endsWith(".json"))
      .map((name) => {
        const slug = name.replace(/\.json$/, "");
        return {
          id: `service:${slug}`,
          slug,
          label: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
          path: servicePath(slug),
          viewUrl: `/services/${slug}`,
        };
      })
      .sort((a, b) => a.label.localeCompare(b.label));

    return NextResponse.json({
      mode: storageMode(),
      repo: process.env.GITHUB_REPO || null,
      branch: process.env.GITHUB_BRANCH || "main",
      pages: PAGE_FILES,
      services,
    });
  } catch (error) {
    return fail(error);
  }
}
