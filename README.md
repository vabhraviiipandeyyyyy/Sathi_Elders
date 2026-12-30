# SATHI Elders

Website built with Next.js (App Router) and Tailwind CSS. No environment variables needed.

## Run locally
Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production check

## Push to GitHub
1. Create an empty repository at https://github.com/new (no README, no .gitignore).
2. In this folder, run (replace YOUR-USERNAME):

        git init
        git add .
        git commit -m "SATHI Elders website"
        git branch -M main
        git remote add origin https://github.com/YOUR-USERNAME/sathi-elders.git
        git push -u origin main

## Deploy on Vercel
1. Sign in at https://vercel.com with GitHub.
2. Choose **Add New → Project** and import `sathi-elders`.
3. Keep the detected settings (Framework: Next.js, root directory: `./`) and click **Deploy**.

Every later push to `main` redeploys automatically. Add your own domain under the project's **Settings → Domains**.

## Edit content
- Phone, WhatsApp, email, description: `app/site.ts`
- Page text and services: `app/page.tsx`
- Colours and font: `tailwind.config.ts`
