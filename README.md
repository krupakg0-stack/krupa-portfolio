# Krupa K G — Personal Portfolio

Personal portfolio website of **Krupa K G**, an engineering student (B.Tech) at REVA University, Bengaluru, showcasing technical skills, academic background, certifications, projects, and contact channels.

## Technologies Used

* **Frontend:** React 19, TypeScript, Vite 8
* **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), Plus Jakarta Sans, Manrope, JetBrains Mono
* **Animations & Icons:** Motion (`motion/react`), Lucide React, custom SVG icons
* **Local Development Server:** Express (optional local API for contact message testing backed by `data/messages.json`; automatically falls back to browser `localStorage` and `mailto:` on static hosting)

## Sections Included

* **Hero** — Introduction, primary calls to action, social links, and developer workspace illustration
* **About** — Academic background, technical interests, and personal goals
* **Skills** — Categorized stack (Programming Languages, Web Technologies, Database & Backend, Tools & Platforms)
* **Projects** — Interactive category filter and project overview modal (*SignBridge*, *Donation Management System*, *IPL Ticket Booking System*, *StyleShop*)
* **Education** — Academic timeline entry for B.Tech at REVA University, Bengaluru
* **Certifications** — Certificate cards with lightbox image preview, original PDF links, and credential verification links
* **Learning Journey** — Core focus areas and continuous learning goals
* **Contact & Footer** — Direct social/email links with copy-to-clipboard, validated contact form, and message log

## Prerequisites

* [Node.js](https://nodejs.org/) (v20.11+ or v22+ recommended)
* npm

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

3. Useful scripts:
   * `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)
   * `npm run build` — Build the static production bundle into `dist/`
   * `npm run preview` — Preview the built `dist/` bundle locally
   * `npm run clean` — Remove `dist/` and `server.js`

## Environment Variables

No API keys or secrets are required to build or run this portfolio. `.env.example` is retained only as a non-secret template reference.

## Deploying to Vercel

This project is configured for static Vite deployment on Vercel via [`vercel.json`](./vercel.json):

1. Push the repository to GitHub (make sure `node_modules/`, `dist/`, `.env*`, and `.aistudio/` remain excluded by `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com/).
3. Verify the project settings:
   * **Framework Preset:** `Vite`
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Deploy. On static hosting, the contact form automatically uses its built-in browser `localStorage` fallback and `mailto:` option instead of the local Express server.
