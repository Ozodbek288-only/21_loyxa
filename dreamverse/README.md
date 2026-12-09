# DREAMVERSE — Every dream is a star.

A futuristic, interactive cosmic web application built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **HTML5 Canvas**, and **Supabase**.

## Features
- **Interactive HTML5 Canvas Galaxy:** Thousands of twinkling stars, nebula lighting, constellation lines, pan/zoom controls, and clickable dream stars.
- **Star Launch Animation:** Publishing a dream triggers an ascending particle-to-star ignition sequence before adding the star to the galaxy.
- **Explore & Random Discovery:** Real-time search, category filtering, sorting (Newest / Most Liked), and one-click random dream discovery modal.
- **Personal Observatory (`/my-dreams`):** Manage, edit, and delete your published stars, track total likes, and view saved favorites.
- **Dual Mode Support:** Works out-of-the-box in clearly labeled **Demo Mode** (persisted via `localStorage`) and automatically upgrades to **Production Mode** when Supabase environment variables are provided.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Add your Supabase project URL and public anon key to `.env.local` (or leave them blank to run in local Demo Mode).

3. **Initialize Supabase Database (Production Mode)**
   - Open your Supabase project's **SQL Editor**.
   - Paste and run the contents of `supabase/schema.sql`. This creates `profiles`, `dreams`, `likes`, and `favorites` tables, atomic like triggers, indexes, and Row Level Security (RLS) policies.

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
