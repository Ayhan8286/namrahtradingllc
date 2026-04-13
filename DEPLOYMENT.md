# Deploying Nmrah Trading: The Launch Guide

Your website is now a high-performance, modularized Next.js application. Here is exactly how to take it live.

## 🚀 Recommendation: Vercel (The Best Choice)
Since this is a Next.js app, **Vercel** is the easiest and most optimized platform. It handles the 16MB image payload flawlessly.

### Step 1: Push code to GitHub
1. Create a new private repository on [GitHub](https://github.com/new).
2. Open your terminal in the project folder and run:
   ```bash
   git init
   git add .
   git commit -m "Production ready - Modularized with baked assets"
   git remote add origin YOUR_GITHUB_REPO_URL
   git branch -M main
   git push -u origin main
   ```

### Step 2: Connect to Vercel
1. Go to [Vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New"** -> **"Project"**.
3. Import your `namarah-trading` repository.
4. Click **"Deploy"**.
5. Once finished, you will have a live URL (e.g., `nmrah.vercel.app`).

---

## ⛅ Alternative: Netlify
Netlify is also excellent for static Next.js sites.

1. Create a [Netlify](https://www.netlify.com/) account.
2. Select **"Import from Git"**.
3. Link your GitHub repository.
4. Use the default build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Click **"Deploy site"**.

---

## 🏢 Option 2: Hostinger (Cost-Effective / Shared Hosting)
Hosting on Hostinger is very economical and stable for this type of business site.

### Step 1: Prepare the Files
1. Open your terminal in the project folder.
2. Run the build command:
   ```bash
   npm run build
   ```
3. A new folder named **`out`** will be created in your project directory. This folder contains all the website files (HTML, CSS, JS, and your high-quality brand images).

### Step 2: Upload to Hostinger
1. Log in to your **Hostinger H-Panel**.
2. Go to **Websites** -> **Manage**.
3. Open the **"File Manager"**.
4. Navigate to the **`public_html`** folder.
5. Upload **the entire contents** of the `out` folder directly into `public_html`.
   - *Note: Do not upload the folder itself, but everything inside it (index.html, _next, etc.).*

---

## 🛠 Hand-Off Checklist
Before you go live, double-check these final points:

1. **WhatsApp Link**: I set the placeholder to `+971 50 123 4567`. Ensure this is updated to your actual corporate number in:
   - `HeroSection.tsx`
   - `ContactSection.tsx`
   - `page.tsx` (the floating button).
2. **Domain Name**: Once deployed, you can buy a domain like `nmrahtrading.com` and connect it via the Vercel/Netlify Dashboard.
3. **SEO**: I have implemented standard meta tags, but you can refine the `title` and `description` in `app/layout.tsx`.

---
**Congratulations! Your platform is ready to dominate the GCC industrial market.**
