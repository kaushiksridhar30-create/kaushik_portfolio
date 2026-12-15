# Kaushik S — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Supabase**.

## Features

- **Minimalist Dark UI**: `#09090B` background with electric blue/violet accents, subtle glassmorphism, and responsive layout.
- **Data-Driven Architecture**: All personal info, skills, projects, education, research, and certifications are separated into `src/data/portfolioData.ts`.
- **Interactive Project Filtering**: Filter projects across *All*, *IoT & Hardware*, *AI & Voice*, and *Full-Stack Web*.
- **Functional Resume Download**: Generates and downloads `Kaushik_S_Resume.txt` directly from verified resume data.
- **Supabase Contact Form**: Stores contact submissions in a `contact_messages` table with Row Level Security (RLS), and gracefully falls back to `mailto:` if Supabase is not yet configured.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Configure Supabase environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (never expose your `service_role` key in frontend code).
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Supabase Setup

1. Create a new project in [Supabase](https://supabase.com/).
2. Open the **SQL Editor** in your Supabase dashboard and run `supabase/schema.sql`.
   - This creates the `contact_messages` table (`id`, `name`, `email`, `message`, `created_at`).
   - Enables Row Level Security (RLS) with an `INSERT`-only policy for `anon` users, preventing public reads.
3. Copy your **Project URL** and **anon public key** from **Project Settings → API** into `.env` (or your hosting provider's environment variables).

## Deployment

Supabase provides the managed backend (PostgreSQL database, Auth, Edge Functions, Storage), while static Vite SPAs are deployed to a frontend host such as **Vercel**, **Netlify**, or **Cloudflare Pages**:

1. Connect this repository to your preferred static host (e.g., Vercel or Netlify).
2. Set the build command to `npm run build` and the output directory to `dist`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the host's Environment Variables settings.
4. Deploy.
