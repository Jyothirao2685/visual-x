# Visual X — Creative Platform for the Next Generation

A multi-page creative platform built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **React Router DOM**. It uses a light editorial palette (`#FBFCF8`) with signature crimson accents (`#E32726`), *Limelight* display typography, and *Inter* body text.

---

## Tech Stack
- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite 6+
- **Styling**: Tailwind CSS v4
- **Routing**: React Router DOM (SPA with anchor scrolling)
- **Icons & Motion**: Lucide React, Framer Motion, GSAP & Lenis (loaded via CDN in `index.html`)
- **Typography**: *Limelight* (Headings) & *Inter* (Body) via Google Fonts

---

## Getting Started

Install dependencies:
```bash
npm install
```

### 1. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` to preview the site with hot module replacement.

### 2. Build for Production
```bash
npm run build
```
Runs TypeScript type-checking and outputs a production static bundle in `dist/`, ready to deploy on Vercel, Netlify, Cloudflare Pages, or any static host. No environment variables or API keys are required.

### 3. Preview Production Build
```bash
npm run preview
```

---

## Pages & Routes

| Route | Page | Overview |
| :--- | :--- | :--- |
| `/` | **Home** | Hero, intro video showcase, pillars carousel, studio capabilities, brand marquee, and call to action |
| `/student` | **Student Platform** | Student hub overview, login/register UI, project submission UI, and featured student projects |
| `/brands` | **Brands & Collaborations** | Creative collaboration, content creation, brand campaigns, student talent, and collaboration brief form |
| `/courses` | **Courses & Curriculum** | Filterable curriculum tracks across video editing, graphic design, audio, Premiere Pro, creative courses, and AI tools |
| `/plans` | **Membership Plans** | Comparison for 1-Month Single Plan and 2-Month Bundle Plan |
| `/connect` | **Connect With VX** | Social links, WhatsApp community link, events/workshops section, and contact form |
| `/about` | **About Us & Team** | Overview, mission & vision, 5 team profiles (*Abhiraj, Vijay, Jacob, Azhar, Nitish*), and journey timeline |

> **Note**: Forms and authentication tabs are front-end UI only; wire them to your preferred backend, form handler, or auth provider before collecting live submissions.

---

## Deployment

This repository includes `vercel.json` for SPA route rewrites and clean URLs on Vercel. For other static hosts, configure a fallback rewrite to `/index.html`.

---

## Replacing Media Assets

Static assets served by the app live in `public/assets/` and are referenced via `/assets/<filename>`. Many image slots use the reusable `<ImagePlaceholder />` component in `src/components/ImagePlaceholder.tsx`.
