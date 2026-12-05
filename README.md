# KTUSPOT Landing Page

A quiet, storytelling-led landing page for **[KTUSPOT](https://www.ktuspot.in/)** — built around the philosophy that **early exposure changes everything**, helping KTU students grow from year one through **Technology, Information, Community, and Collaboration**.

## Story Structure

1. **Hero**: Clear ideology & dual entry—immediate positioning for visitors/organizations plus a 1-click **Quick access for students** tool dock (`Question Papers`, `Official Syllabus`, `Activity Points`, `KTU Notice Board`, `Notes`).
2. **Core Philosophy & 4 Pillars (`#story`)**:
   - **01 · Technology**: Removing semester search friction with instant course lookup (`CST301`, `CST201`, `GYEST104`).
   - **02 · Information**: Official 2019 & 2024 scheme syllabi, Activity Points rules, and clear academic guidance.
   - **03 · Community**: Belonging that sparks early exposure from Semester 1 rather than Semester 6–7.
   - **04 · Collaboration**: Partnering with campus clubs, student organizations, and contributors across Kerala.
3. **KTU Notice Board (`#notices`)**: Filterable bulletin board for the latest KTU circulars, scheme guides, and KTUSPOT updates.
4. **Closing Invitation & Footer**: Direct links to live student tools, WhatsApp community, and collaboration contact.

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
