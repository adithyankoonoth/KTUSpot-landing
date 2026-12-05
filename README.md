# KTUSPOT Landing Page

A quiet, storytelling-led landing page for **[KTUSPOT](https://www.ktuspot.in/)** — students helping students of APJ Abdul Kalam Technological University (KTU) in Kerala at every phase, from the first semester to the first job and beyond.

## Story Structure

1. **Hero & Quick Access**: Clear identity for students, colleges, companies, and partners plus 1-click access to `Question papers`, `Syllabus`, `Activity points`, `KTU notice board`, and `Notes`.
2. **Why We Exist & How We Help (`#story`)**:
   - **Why we exist**: *"For the students we may never meet."*
   - **5 Pillars**: `01 Technology`, `02 Information`, `03 Community`, `04 Collaboration`, `05 Opportunities and growth`.
   - **Every phase**: `Sem 1–2`, `Sem 3–4`, `Sem 5–8`, `After graduation` + **What's next** roadmap.
3. **KTU Notice Board (`#notices`)**: Filterable bulletin board (`All`, `KTU Circular`, `Scheme`, `KTUSPOT`, `Community`).
4. **Why Work With KTUSPOT (`#partners`)**: Reach, trust, student-led model, and partnership paths for colleges, companies, and CSR sponsors.
5. **Closing CTA & Footer**: Direct links to student tools, community, and collaboration contact.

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
