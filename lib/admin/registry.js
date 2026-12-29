// The content files the dashboard can edit. Paths are checked against this
// list (and the services folder) so the API can never touch other files.

export const PAGE_FILES = [
  {
    id: "global",
    label: "Site settings",
    description: "SEO defaults, top bar, header menu, WhatsApp button and footer",
    path: "content/global.json",
    viewUrl: "/",
  },
  { id: "home", label: "Home", description: "Every section of the home page", path: "content/pages/home.json", viewUrl: "/" },
  { id: "about", label: "About Us", path: "content/pages/about.json", viewUrl: "/about-us" },
  { id: "services", label: "Services overview", path: "content/pages/services.json", viewUrl: "/services" },
  { id: "tax-hub", label: "Tax & Compliance Hub", path: "content/pages/tax-hub.json", viewUrl: "/tax-compliance-hub" },
  { id: "pricing", label: "Pricing", path: "content/pages/pricing.json", viewUrl: "/pricing" },
  { id: "team", label: "Team", path: "content/pages/team.json", viewUrl: "/team" },
  { id: "testimonials", label: "Testimonials", path: "content/pages/testimonials.json", viewUrl: "/testimonials" },
  { id: "contact", label: "Contact", path: "content/pages/contact.json", viewUrl: "/contact" },
];

export const SERVICES_DIR = "content/services";
export const UPLOADS_DIR = "public/uploads";
export const IMAGE_DIRS = ["public/images", UPLOADS_DIR];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Slugs that already have their own folder under app/(site)/services and so
// can't be used for a content-driven service page.
export const RESERVED_SERVICE_SLUGS = new Set([
  "audit-assurance",
  "business-planning",
  "financial-projections",
  "strategic-planning",
]);

export function isValidSlug(slug) {
  return typeof slug === "string" && slug.length <= 60 && SLUG.test(slug);
}

export function servicePath(slug) {
  return `${SERVICES_DIR}/${slug}.json`;
}

export function isEditablePath(repoPath) {
  if (PAGE_FILES.some((file) => file.path === repoPath)) return true;
  const match = /^content\/services\/([a-z0-9-]+)\.json$/.exec(String(repoPath));
  return Boolean(match && isValidSlug(match[1]));
}
