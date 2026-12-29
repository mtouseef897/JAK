import { NextResponse } from "next/server";

import { StorageError } from "@/lib/admin/storage";

export function fail(error) {
  if (error instanceof StorageError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("[admin]", error);
  return NextResponse.json({ error: "Something went wrong on the server" }, { status: 500 });
}

export function badRequest(message) {
  return NextResponse.json({ error: message }, { status: 400 });
}
