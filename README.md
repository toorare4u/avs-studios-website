# AVS° STUDIOS — Website

Independent creative production studio website built for **AVS° STUDIOS** (Mumbai, Maharashtra, India).

> *"Every frame has a purpose."*

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (`<MotionConfig reducedMotion="user">`)
- **Fonts**: `Space Grotesk`, `Instrument Serif`, `IBM Plex Mono` (`next/font/google`)

## Quick Start

```bash
npm install
npm run dev      # Local development at http://localhost:3000
npm run lint     # ESLint checks
npm run build    # Production build
npm start        # Run production server
```

## Editing Studio Content (No Redesign Needed)

All editable brand data, portfolio projects, services, founder slots, testimonials, and Instagram gallery items live in one file:

- **`src/data/studioData.ts`**

### 1. Replace or Add Portfolio Projects
- Update `PORTFOLIO_PROJECTS` in `src/data/studioData.ts`.
- Add images to `public/images/` and reference them as `/images/<filename>.jpg`.
- Keep `isConcept: true` on any self-initiated or fictional studies (`YUGA`, `RELANCE RITUAL`, `MUMBAI LOCAL`, etc.) so they are never presented as paid client work.

### 2. Add Real Founder Portraits
No AI-generated portraits are used. Drop genuine portraits into `public/images/founders/`:
- `/public/images/founders/vedant.jpg`
- `/public/images/founders/atharva.jpg`
- `/public/images/founders/sankalp.jpg`

Then update `src/components/Founders.tsx` to render `<Image />` using each founder's `filenameHint`.

### 3. Add Verified Client Testimonials
Replace `TESTIMONIAL_SLOTS` in `src/data/studioData.ts` with verified client quotes once collected.

### 4. Connect Instagram (`@the_avstudios`)
`INSTAGRAM_GALLERY` in `src/data/studioData.ts` is a manually curated editorial gallery (no fake engagement numbers or simulated live API). To automate, connect the official Meta Instagram Graph API or an approved embed.

### 5. Connect Contact Form Delivery
`src/components/ContactForm.tsx` validates enquiries client-side and currently prepares a ready-to-send `mailto:avsstudios10@gmail.com` email draft (plus one-click copy). To deliver emails automatically, add a server API route (e.g. `src/app/api/enquiry/route.ts`) using Resend, Nodemailer, or Formspree and POST from `handleSubmit`.

### 6. Set Canonical Domain for Open Graph
Set `NEXT_PUBLIC_SITE_URL` in your hosting environment when deploying live.
