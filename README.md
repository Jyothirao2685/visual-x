# Visual X — Creative Platform for the Next Generation

A professional, enterprise-grade creative platform built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **React Router DOM**. Referenced against the **T-Hub** institutional creative aesthetic — featuring a crisp architectural layout, cinematic dark surfaces (`#0D0E11`), signature crimson accents (`#E32726`), modular multi-page routing, and full dropdown navigation.

---

## ⚡ Tech Stack
- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite 6+
- **Styling**: Tailwind CSS v4 + PostCSS
- **Routing**: React Router DOM (Multi-page SPA with deep anchor linking)
- **Icons & Graphics**: Lucide React + Authentic Simple Icons Brand SVGs (WhatsApp, Instagram, YouTube, LinkedIn, X)
- **Typography**: *Space Grotesk* (Headings) & *Plus Jakarta Sans* (Body)

---

## 🚀 Getting Started

### 1. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the live platform with hot module replacement.

### 2. Build for Production
```bash
npm run build
```
Creates an optimized static bundle in the `dist/` directory ready for deployment on Vercel, Netlify, Cloudflare Pages, AWS, or any web host.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 🧭 Multi-Page Platform Navigation & Structure

| Route | Page | Key Features & Sections |
| :--- | :--- | :--- |
| `/` | **Home Page** | Hero (*"Where Creativity Meets Opportunity"*), 4 Core Pillars (*For Students, For Brands, For Creators, For Community*), 9-Item Workspace Gallery, Final CTA |
| `/student` | **Student Platform** | Student Hub Overview, Interactive Login Tab, Register Tab, *Share Your Project* Studio with category chips & upload dropzone, Student Projects Feed |
| `/brands` | **Brands & Collaborations** | Creative Collaboration, Content Creation checklist, Brand Campaigning, Student Talent sourcing, and Brand Collab Brief Form |
| `/courses` | **Courses & Curriculum** | Interactive filter tabs across 6 tracks: Video Editing, Graphic Designing, Audio, Premiere Pro, Creative Courses, AI Tools |
| `/plans` | **Membership Plans** | Side-by-side comparison for **1-Month Single Plan** vs. **2-Month Bundle Plan** with feature checklists & enrollment modal |
| `/connect` | **Connect With VX** | Social Media Hub, WhatsApp Community Group (+), Events & Workshops Schedule with RSVP, Contact Us Form |
| `/about` | **About Us & Team** | What is VX, Why VX, Mission & Vision, 5 Team Profiles (*Abhiraj, Vijay, Jacob, Azhar, Nitish*) with interactive selector, 3-Year Journey Timeline |

---

## 🖼️ Image Placeholders & Asset Replacement

All image slots are powered by the reusable `<ImagePlaceholder />` component located in [`src/components/ImagePlaceholder.tsx`](file:///c:/Client/Visual%20X/src/components/ImagePlaceholder.tsx).

To replace any placeholder with your own photo:
1. Place your images in `public/assets/` or `src/assets/`.
2. Pass the `imageSrc` prop to `<ImagePlaceholder title="..." imageSrc="/assets/your-photo.jpg" />`, or replace it directly with a standard `<img src="..." alt="..." />` tag.
