This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Theme scripts and assets

The site loads the Crafto theme scripts from `public/js` in this order: `jquery.min.js`, `vendors.bundle.min.js`, `main.min.js` (see `modules/scripts/CustomScripts.js`). Each `.min.js` file is a terser build of the source file next to it. After editing `main.js` (or `jquery.js` / `vendors.min.js`), rebuild the minified file:

```bash
npx terser@5 public/js/main.js -c -m --comments '/^!/' -o public/js/main.min.js
```

- Site-specific responsive fixes live in `styles/css/jak-responsive.css`, which loads after the theme CSS.
- `public/fonts/icomoon-lite.woff2` holds only the `line-icon-*` glyphs the site uses. A new `line-icon-*` class still works, because it falls back to the full `icomoon` font, but you can add its code point to the subset to keep pages light.
- Reference images with absolute paths (`/images/...`), and prefer the `.webp` versions.

## Content admin dashboard

All text, links and images on the site live in JSON files under `content/`:

| File | What it holds |
| --- | --- |
| `content/global.json` | SEO defaults, top bar, header menu, WhatsApp button, footer |
| `content/pages/*.json` | One file per page (home, about, services, tax hub, pricing, team, testimonials, contact) |
| `content/services/<slug>.json` | One file per service page, served at `/services/<slug>` |

Admins edit them at **`/admin`**. Each save is committed to GitHub, and the host
redeploys the site, so changes are live a minute or two later. Uploaded images go
to `public/uploads/` the same way (PNG, JPG, WebP, GIF or AVIF, up to 4 MB).

### Setup

1. Create a GitHub **fine-grained personal access token**: GitHub → Settings →
   Developer settings → Fine-grained tokens. Give it access to this repository
   only, with **Repository permissions → Contents: Read and write**.
2. In the hosting dashboard, add the variables from `.env.example`:
   `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (`openssl rand -hex 32`),
   `GITHUB_TOKEN`, `GITHUB_REPO`, `GITHUB_BRANCH`.
3. Make sure the host deploys automatically on every push to `GITHUB_BRANCH`
   (the default on Vercel and Netlify).
4. Redeploy, then open `/admin` and sign in.

Locally, copy `.env.example` to `.env.local` and set only the two `ADMIN_`
variables: without `GITHUB_TOKEN` the dashboard writes straight to the files on
disk, and `npm run dev` shows the change at once. In production, saving is
refused unless the GitHub variables are set.

### Notes

- Saves are checked against the file's current version, so two people editing the
  same page can't overwrite each other: the second save asks for a reload.
- New service pages are created from the dashboard ("+ New service page"). Link
  them from the header menu in **Site settings** and from the **Services overview** page.
- The **JSON (advanced)** tab edits a file's raw content, for structural changes
  the form doesn't cover.
- To add a new editable page, create its JSON file, read it from the page, and add
  it to `PAGE_FILES` in `lib/admin/registry.js`.
