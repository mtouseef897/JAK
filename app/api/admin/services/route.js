import { NextResponse } from "next/server";

import {
  RESERVED_SERVICE_SLUGS,
  isValidSlug,
  servicePath,
} from "@/lib/admin/registry";
import { badRequest, fail } from "@/lib/admin/respond";
import { deleteFile, writeFile } from "@/lib/admin/storage";

export const dynamic = "force-dynamic";

function newService(title) {
  return {
    seo: { title, description: "" },
    banner: { label: title, heading: "" },
    intro: { heading: title, paragraphs: [""] },
    benefits: { heading: "Key benefits", items: [""] },
    primaryButton: { label: "Get Started", href: "/contact" },
    sidebar: {
      relatedTitle: "Related Services",
      related: [{ label: "All Services", href: "/services" }],
      boxTitle: "Need help?",
      boxText: "",
      boxButton: { label: "Contact Us", href: "/contact" },
      checklist: [""],
    },
    cta: {
      heading: "Ready to get started?",
      text: "",
      button: { label: "Book a Free Consultation", href: "/contact" },
    },
  };
}

// Create a new service page.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid request");
  }
  const title = String(body?.title || "").trim().slice(0, 100);
  const slug = String(body?.slug || "").trim();
  if (!title) return badRequest("Give the service a name");
  if (!isValidSlug(slug)) {
    return badRequest("The web address can only use lowercase letters, numbers and dashes");
  }
  if (RESERVED_SERVICE_SLUGS.has(slug)) return badRequest("That web address is already used by another page");

  const content = newService(title);
  try {
    const result = await writeFile(servicePath(slug), `${JSON.stringify(content, null, 2)}\n`, {
      sha: null,
      message: `Admin: add service ${slug}`,
    });
    return NextResponse.json({ ok: true, path: servicePath(slug), ...result });
  } catch (error) {
    if (error.status === 422 || error.status === 409) {
      return NextResponse.json({ error: "A service with that web address already exists" }, { status: 409 });
    }
    return fail(error);
  }
}

// Delete a service page.
export async function DELETE(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid request");
  }
  const slug = String(body?.slug || "");
  if (!isValidSlug(slug)) return badRequest("Unknown service");
  if (!body?.sha) return badRequest("Missing file version; reload the file");
  try {
    await deleteFile(servicePath(slug), { sha: body.sha, message: `Admin: remove service ${slug}` });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return fail(error);
  }
}
