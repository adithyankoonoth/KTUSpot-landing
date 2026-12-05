# KTUSPOT Landing Page

A futuristic, editorial, interactive storytelling landing page for **[KTUSPOT](https://www.ktuspot.in/)** — an independent, student-driven academic resource platform for APJ Abdul Kalam Technological University (KTU), Kerala.

## Features

- **Daylight Editorial & KTUSPOT Sky Aesthetic**: Combines KTUSPOT's signature sky-blue (`#5da3f5`), cobalt (`#2a5e8c`), and midnight navy (`#0b1b36`) palette with `Geist`, `Geist Mono`, and `Instrument Serif` typography.
- **Sticky Navigation & Tools Index**: Smooth anchor scrolling, accessible `Tools` dropdown linking directly to live `ktuspot.in` destinations (and honestly labeling `Notes / Study Resources` and `Class Scheduler` as Coming Soon), plus a responsive mobile drawer.
- **8-Chapter Narrative Flow**:
  1. **Hero**: Centered editorial typography with flanking tilted academic artifacts (`CST301`, `Syllabus`, `120 PTS`).
  2. **The Reality**: Interactive transition from scattered WhatsApp/Drive links to a unified course workspace.
  3. **Meet KTUSPOT**: Full-bleed sky chapter with an interactive replica of the live `ktuspot.in` Search & Results interface.
  4. **Explore the Tools**: Interactive 5-card grid for Question Papers, Syllabus, Activity Points (2024/2019 guide), Notes roadmap, and expandable More Resources.
  5. **Interactive Workbench**: Simulated Scheme / Branch / Semester / Course search (`CST301`, `CST201`, `MCN401`, `MAT101`, `GYEST104`, `PCCST302`) with ZIP/Merged PDF mode toggle and Syllabus preview.
  6. **Built for Every KTU Student**: Editorial collage covering first-year orientation through final-semester exam preparation.
  7. **Community & Impact**: Typography-led manifesto with real community links and zero fabricated metrics.
  8. **Final CTA & Footer**: Complete verified links, independent platform disclaimer, and Back-to-Top navigation.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Deployment

```bash
npm run build
```

This project uses `output: "export"` in `next.config.ts`, generating a static site in `./out` ready for edge hosting.

### Deploying to Cloudflare Pages (Recommended)
1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `adithyankoonoth/KTUSpot-landing` (`main` branch).
3. Configure build settings:
   - **Framework preset**: `Next.js (Static HTML Export)` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
4. Click **Save and Deploy**.

### Deploying via Cloudflare Workers / Wrangler CLI
`wrangler.jsonc` is pre-configured with `"assets": { "directory": "./out" }`:

```bash
npm run build
npx wrangler deploy
```

### Deploying to Vercel
1. Connect your GitHub repository (`adithyankoonoth/KTUSpot-landing`) in [Vercel](https://vercel.com/new).
2. Keep the default **Next.js** preset (`npm run build`) and click **Deploy**.
