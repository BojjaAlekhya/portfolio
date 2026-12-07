# Bojja Alekhya — Developer & Data Analyst Portfolio

A modern, responsive personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed around a deep midnight-navy dark theme with subtle purple/blue gradients, glassmorphism cards, accessible UI primitives, and a serverless contact API ready for Vercel deployment.

## Features

- **9 Structured Sections**:
  1. **Navbar**: Sticky glassmorphism navigation bar with monogram logo, section links, mobile drawer, and downloadable Resume PDF button.
  2. **Hero**: Professional introduction, availability badge, profile illustration, verified highlights, social links, and `Let's Talk` CTA.
  3. **About Me**: Career objective, academic progression (MCA & B.Sc), soft skills, and core areas of interest.
  4. **Technical Skills**: Interactive category filter tabs (`All`, `Frontend`, `Backend & Data/AI`, `Database`, `Tools`) with smooth Framer Motion layout transitions.
  5. **Featured Projects**: Showcases the **Automated Examination System for Subjective & MCQ Evaluation** (`Python`, `AI`, `NLP`, `Machine Learning`) with an interactive Case Study modal.
  6. **Experience & Training**: Honest timeline presenting certified SmartBridge MERN training and MCA capstone work without fabricated corporate experience.
  7. **Education & Certifications**: MCA (CGPA 8.11), B.Sc (CGPA 7.50), and verified SmartBridge Full Stack (MERN) certification.
  8. **Contact Section**: Client + server validated contact form with loading states, honeypot anti-spam protection, one-click email copy, and direct contact cards.
  9. **Footer**: Social links and quick back-to-top navigation.
- **Easy Content Customization**: Edit a single file (`src/data/portfolio.ts`) to update all text, skills, projects, links, and credentials.
- **Serverless Contact API**: `POST /api/contact` supports **Resend** (`RESEND_API_KEY`) or a generic **Webhook** (`CONTACT_WEBHOOK_URL`), with a safe preview fallback when no provider key is set locally.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion (with `reducedMotion="user"` accessibility support)
- **Icons**: Lucide React

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts   # Serverless contact form handler
│   ├── globals.css            # Theme tokens, glassmorphism utilities, dark theme
│   ├── layout.tsx             # Fonts & SEO metadata
│   ├── loading.tsx            # Loading skeleton UI
│   └── page.tsx               # Main portfolio page
├── components/
│   ├── ui/                    # Reusable MotionProvider, Reveal, SectionHeading, SocialIcons
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/
│   └── portfolio.ts           # Central editable portfolio content
└── types/
    └── portfolio.ts           # TypeScript interfaces
public/
├── Bojja_Alekhya_Resume.pdf   # Downloadable resume PDF (replace anytime with latest PDF)
└── images/
    ├── profile-avatar.jpg
    └── project-exam-system.jpg
```

## Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   Fill in `RESEND_API_KEY` (or `CONTACT_WEBHOOK_URL`) in `.env.local` if you want live email forwarding locally.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production build check**:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL of your deployed site (e.g. `https://your-portfolio.vercel.app`) for SEO/OpenGraph metadata. |
| `RESEND_API_KEY` | Optional* | API key from [Resend](https://resend.com) for sending contact form submissions via email. |
| `CONTACT_TO_EMAIL` | Optional | Recipient email address (defaults to `bojjaalekhya12@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address in Resend (defaults to `Portfolio Contact <onboarding@resend.dev>`). |
| `CONTACT_WEBHOOK_URL` | Optional* | Alternative webhook endpoint (e.g., Formspree, Slack, Discord) if not using Resend. |

\*If neither `RESEND_API_KEY` nor `CONTACT_WEBHOOK_URL` is configured, `/api/contact` still validates submissions and returns a safe preview-mode confirmation.

## Customizing Content

- **Profile, Skills, Projects, Experience & Education**: Update `src/data/portfolio.ts`.
- **Resume PDF**: Replace `public/Bojja_Alekhya_Resume.pdf` with an updated PDF file of the same name (or update `personal.resumeUrl` in `src/data/portfolio.ts`).
- **Profile Photo**: Replace `public/images/profile-avatar.jpg` with a real headshot photo if desired.

## Deploying to Vercel

1. Push this repository to **GitHub**.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) in **Project Settings -> Environment Variables**.
4. Click **Deploy**. Vercel automatically detects Next.js and builds both the static pages and the `/api/contact` serverless route.
