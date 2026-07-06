# Turbine Marketing

![App Preview](https://imgix.cosmicjs.com/60f61620-7979-11f1-a959-df6e945f2fa2-autopilot-photo-1519085360753-af0119f7cbe7-1783369764846.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, lead-generation focused marketing agency website built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Turbine Marketing showcases services, team members, case studies, and client testimonials with a fast, SEO-optimized, fully responsive experience.

## Features

- 🏠 **Dynamic Homepage** — Hero, featured services, standout case studies, and social proof from testimonials
- 🛠️ **Services** — SEO optimized website building, organic social media management, and paid advertising with key features
- 👥 **Team Members** — Meet the team with headshots, roles, bios, and social links
- 📁 **Case Studies** — Detailed challenge/solution/results breakdowns with galleries and related services
- 💬 **Testimonials** — Star-rated client quotes with photos and company details
- ⚡ **Server-rendered & SEO-ready** — Dynamic metadata, fast loads, and clean semantic markup
- 📱 **Fully responsive** — Beautiful across mobile, tablet, and desktop

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a4c0f9b67f2f6a3f80503ed&clone_repository=6a4c111a67f2f6a3f8050441)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a creative agency website with portfolio work, services, team members, and client testimonials.
>
> User instructions: A company website with services, team members, case studies, and testimonials. Focused on lead generation through SEO optimized website building, organic social media management, paid advertising."

### Code Generation Prompt

> Build a Next.js application for a company website called "Turbine Marketing". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A company website with services, team members, case studies, and testimonials. Focused on lead generation through SEO optimized website building, organic social media management, paid advertising.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the bucket containing your content

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all services
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch a single case study with related service (depth resolves connections)
const { object: caseStudy } = await cosmic.objects
  .findOne({ type: 'case-studies', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app reads from four Cosmic object types:

- **services** — `service_name`, `icon`, `tagline`, `description`, `key_features`, `featured_image`
- **team-members** — `name`, `role`, `bio`, `headshot`, `social_links`
- **case-studies** — `project_title`, `client_name`, `summary`, `challenge`, `solution`, `results`, `featured_image`, `gallery`, `related_service`
- **testimonials** — `quote`, `client_name`, `client_company`, `client_photo`, `rating`, `related_case_study`

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with `depth(1)` to resolve connected objects.

## Deployment Options

### Vercel (Recommended)

1. Push your code to a Git repository
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify

1. Import your repository in [Netlify](https://netlify.com)
2. Add the environment variables in Site Settings
3. Deploy

<!-- README_END -->