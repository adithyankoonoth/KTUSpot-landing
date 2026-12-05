# KTUSPOT Landing Page

A quiet, storytelling-led landing page for **[KTUSPOT](https://www.ktuspot.in/)** — built to provide **help at every step of your KTU journey**, from first year through graduation into a career or starting your own venture.

## Story Structure

1. **Hero**: Clear identity and purpose right on landing plus a 1-click **Quick access for students** tool dock (`Question Papers`, `Official Syllabus`, `Activity Points`, `KTU Notice Board`, `Notes`).
2. **The KTU Journey (`#story`)**:
   - **01 · Clear the Semester Noise**: Question Papers & Official Syllabus together (`CST301`, `CST201`, `GYEST104`).
   - **02 · Clarity Along the Way**: Official 2019 & 2024 scheme syllabi, 120-pt Activity Points rules, and KTU updates.
   - **03 · Community & Exposure**: Peer support, belonging, and early exposure along the journey.
   - **04 · Beyond Graduation**: Preparing for either a career/job or launching a venture of your own, alongside upcoming Notes & Class Scheduler.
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
