---
description: How to host the Cinematic Canvas portfolio for free and set up a custom email domain.
---

# Deploying Cinematic Canvas & Setting Up Free Email

This guide will walk you through hosting your portfolio on **Vercel (for free)** and setting up a custom domain with **Zoho Mail (for free email)**.

## Phase 1: Free Hosting with Vercel

7.  **Push Code to GitHub** (Done):
    *   Repository: `https://github.com/manoharakula/chandu-portfolio`

8.  **Deploy on Vercel**:
    *   Go to [Vercel](https://vercel.com/) and sign up/login with your GitHub account.
    *   Click **"Add New..."** -> **"Project"**.
    *   Import your `chandu-portfolio` repository.
    *   **Framework Preset**: Keep as `Vite`.
    *   **Build Command**: `npm run build`.
    *   **Output Directory**: `dist`.
    *   Click **Deploy**.

    *Result*: Your site will be live at `https://chandu-portfolio.vercel.app` (or similar).

9.  **Connect a Custom Domain (Optional)**:
    *   If you buy a domain (e.g., `chandugoud.com`), go to your Vercel Project Settings -> **Domains**.
    *   Add your domain.
    *   Follow the instructions to update your DNS records.

## Phase 2: Professional Email (Optional)

You are currently using `chandugoudarts@gmail.com`, which is perfect for starting out.
If you later decide to get a custom domain email (like `contact@chandugoud.com`), you can use **Zoho Mail** (Free Plan):

1.  **Sign Up for Zoho Mail**:
    *   Go to [Zoho Mail Pricing](https://www.zoho.com/mail/zohomail-pricing.html).
    *   Find the **"Forever Free Plan"**.
    *   Sign up using your custom domain.

2.  **Verify Domain**:
    *   Add the **TXT Record** or **CNAME Record** provided by Zoho to your domain's DNS settings.

3.  **Configure MX Records**:
    *   Add the **MX Records** from Zoho to your domain's DNS settings.

4.  **Create Your Email Account**:
    *   Create user: `contact@chandugoud.com`.

---

**Summary Checklist**:
- [x] Code pushed to GitHub (`chandu-portfolio`).
- [ ] Site deployed on Vercel.
- [ ] Domain connected (Optional).
