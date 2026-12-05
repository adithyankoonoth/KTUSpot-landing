# KTUSPOT Landing Page

A quiet, uncluttered storytelling landing page for **[KTUSPOT](https://www.ktuspot.in/)** — an independent, student-driven academic resource platform for APJ Abdul Kalam Technological University (KTU), Kerala.

## Story Structure

1. **Hero**: Calm opening with floating academic artifacts and direct entry to `ktuspot.in`.
2. **Product Reveal & Narrative Beats (`#story`)**:
   - **The Problem**: Scattered WhatsApp forwards, Drive folders, and unknown schemes.
   - **How We Tackled It**: One organized lookup by course code, scheme, and semester.
   - **What Is KTUSPOT**: Question Papers (ZIP / Merged PDF) and inline Syllabus side by side, plus the 2024/2019 Activity Points Guide and upcoming tools.
3. **KTU Notice Board (`#notices`)**: Filterable bulletin board for the latest KTU circulars, scheme guides, and KTUSPOT updates.
4. **Closing CTA & Footer**: Direct links to live `ktuspot.in` tools and official community channels.

## Updating the KTU Notice Board

Edit `KTU_NOTICES` in `src/data/notices.ts` to add, pin, or update notices and push to `main`:

```ts
{
  id: "unique-notice-id",
  title: "Notice headline",
  summary: "Short one-sentence explanation for students.",
  date: "Dec 2026",
  category: "KTU Circular", // "KTU Circular" | "KTUSPOT" | "Scheme" | "Community"
  pinned: true,
  href: "https://ktu.edu.in/",
  linkLabel: "Read Notice",
}
```

## Local Development & Cloudflare Deployment

```bash
npm install
npm run dev
```

Build static export (`./out`) for Cloudflare Pages or Workers:

```bash
npm run build
```

- **Cloudflare Pages**: Connect `adithyankoonoth/KTUSpot-landing` (`main`), build command `npm run build`, output directory `out`.
- **Cloudflare Workers**: `npx wrangler deploy` (preconfigured in `wrangler.jsonc`).
