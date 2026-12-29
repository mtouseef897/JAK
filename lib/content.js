import fs from "node:fs";
import path from "node:path";

// Server-only helpers for reading the editable content in /content.
// Pages are prerendered at build time, so a saved change appears on the live
// site once the host has rebuilt it.

const CONTENT_DIR = path.join(process.cwd(), "content");
const SERVICES_DIR = path.join(CONTENT_DIR, "services");

export function readContent(relativePath) {
  const filePath = path.join(CONTENT_DIR, relativePath);
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function listServiceSlugs() {
  return fs
    .readdirSync(SERVICES_DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""));
}

export function readService(slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const filePath = path.join(SERVICES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function pageMetadata(seo) {
  if (!seo) return {};
  return {
    title: seo.title || undefined,
    description: seo.description || undefined,
  };
}
