// Helpers that decide how each content value is edited.

const LABELS = {
  href: "Link",
  url: "Link",
  seo: "SEO (search engines)",
  cta: "Call to action",
  faq: "FAQ",
  bestFor: "Best for",
  imageAlt: "Image description (alt text)",
  logoAlt: "Logo description (alt text)",
  ariaLabel: "Screen-reader label",
  titleTemplate: "Title template",
  dialNumber: "Number to dial",
};

export const HINTS = {
  href: "A page on this site such as /contact, a full https:// address, mailto:name@example.com or tel:+92…",
  url: "A full https:// address, mailto: or tel: link",
  link: "A full https:// address",
  icon: "Icon class name, e.g. bi-award (see icons.getbootstrap.com) or line-icon-Globe",
  titleTemplate: "%s is replaced by each page's own title",
  dialNumber: "Digits only with country code, used for the phone link",
  imageAlt: "Describes the image for screen readers and search engines",
  description: "Shown in Google results. Aim for 120–160 characters.",
  counter: "The number that counts up on the image",
  rating: "Stars, 0 to 5",
  show: "Untick to hide this block from the site",
  mostPopular: "Highlights this plan with the 'Most Popular' badge",
  network: "facebook, youtube, linkedin, whatsapp, instagram, x or tiktok",
};

const SUMMARY_KEYS = [
  "title",
  "name",
  "label",
  "tabLabel",
  "question",
  "heading",
  "network",
  "value",
  "quote",
];

export function humanize(key) {
  if (LABELS[key]) return LABELS[key];
  const words = String(key)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function singular(key) {
  const label = humanize(key);
  if (/ies$/i.test(label)) return label.replace(/ies$/i, "y");
  if (/(ses|xes)$/i.test(label)) return label.slice(0, -2);
  if (/s$/i.test(label) && !/ss$/i.test(label)) return label.slice(0, -1);
  return label;
}

const IMAGE_FILE = /\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i;

export function stringKind(key, value) {
  const k = String(key || "");
  if (/(image|photo|logo|avatar|thumbnail)$/i.test(k) && !/alt$/i.test(k)) return "image";
  if (/^(icon|src|iconSrc)$/i.test(k) && IMAGE_FILE.test(value || "")) return "image";
  if (/(href|url)$/i.test(k) || /^(link|videoUrl)$/i.test(k)) return "link";
  if (
    /(text|description|answer|paragraphs?|quote|message|note|tagline|expertise|boxText)$/i.test(k) ||
    String(value || "").length > 90
  ) {
    return "long";
  }
  return "short";
}

export function summarize(item, index) {
  if (typeof item === "string") return item.trim() ? truncate(item) : `Item ${index + 1}`;
  if (item && typeof item === "object") {
    for (const key of SUMMARY_KEYS) {
      if (typeof item[key] === "string" && item[key].trim()) return truncate(item[key]);
    }
    for (const value of Object.values(item)) {
      if (typeof value === "string" && value.trim()) return truncate(value);
    }
  }
  return `Item ${index + 1}`;
}

function truncate(text, length = 70) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > length ? `${clean.slice(0, length - 1)}…` : clean;
}

// A blank copy of an existing item, used when "Add" is pressed. Text is
// cleared; numbers and switches keep their value so the new item is valid.
export function blankLike(value) {
  if (Array.isArray(value)) return value.length ? [blankLike(value[0])] : [];
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, blankLike(v)]));
  }
  if (typeof value === "string") return "";
  return value;
}

// Remembers the shape of the first item of every list in a file, so a list
// the admin empties can still get new items of the right shape.
export function collectTemplates(value, path = "", out = {}) {
  if (Array.isArray(value)) {
    const key = `${path}[]`;
    if (value.length && !(key in out)) out[key] = blankLike(value[0]);
    value.forEach((item) => collectTemplates(item, key, out));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([k, v]) => collectTemplates(v, path ? `${path}.${k}` : k, out));
  }
  return out;
}

export function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
