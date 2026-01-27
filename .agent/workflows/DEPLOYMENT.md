---
description: How to host the Cinematic Canvas portfolio for free and set up a custom email domain.
---

# Deploying Cinematic Canvas & Setting Up Free Email

This guide will walk you through hosting your portfolio on **Vercel (for free)** and setting up a custom domain with **Zoho Mail (for free email)**.

## Phase 1: Free Hosting with Vercel

1.  **Push Code to GitHub**:
    *   Create a GitHub repository (e.g., `cinematic-canvas`).
    *   Push your current project code to this repository.

2.  **Deploy on Vercel**:
    *   Go to [Vercel](https://vercel.com/) and sign up with your GitHub account.
    *   Click **"Add New..."** -> **"Project"**.
    *   Import your `cinematic-canvas` repository.
    *   **Framework Preset**: Keep as `Vite`.
    *   **Build Command**: `npm run build`.
    *   **Output Directory**: `dist`.
    *   Click **Deploy**.

    *Result*: Your site will be live at `https://cinematic-canvas-yourname.vercel.app`.

3.  **Connect a Custom Domain (Optional)**:
    *   If you bought a domain (e.g., `chandugoud.com`), go to your Vercel Project Settings -> **Domains**.
    *   Add your domain.
    *   Follow the instructions to update your DNS records (A Record / CNAME) at your domain registrar (GoDaddy, Namecheap, etc.).

## Phase 2: Free Professional Email (e.g., contact@chandugoud.com)

To get a professional email like `contact@chandugoud.com` for free, utilize **Zoho Mail's Forever Free Plan**.

1.  **Sign Up for Zoho Mail**:
    *   Go to [Zoho Mail Pricing](https://www.zoho.com/mail/zohomail-pricing.html).
    *   Scroll down to find the **"Forever Free Plan"** (up to 5 users, 5GB/user).
    *   Sign up using your custom domain.

2.  **Verify Domain**:
    *   Zoho will ask you to verify ownership.
    *   Add the **TXT Record** or **CNAME Record** they provide to your domain's DNS settings (where you bought the domain).

3.  **Configure MX Records**:
    *   Once verified, you must point your email traffic to Zoho.
    *   Add the **MX Records** from Zoho to your domain's DNS settings.
    *   *Note*: This effectively routes emails sent to your domain to Zoho's servers.

4.  **Create Your Email Account**:
    *   In the Zoho Control Panel, create your user: `contact@chandugoud.com`.

5.  **Link to Website**:
    *   Update the `mailto:` links in your `ContactSection.tsx` and `Footer.tsx` if they aren't already set to this new email.

## Alternative: Cloudflare Email Routing (Forwarding Only)

If you don't need a full inbox and just want to *receive* emails at `contact@chandugoud.com` and have them forwarded to your personal Gmail:

1.  **Use Cloudflare for DNS**:
    *   Point your domain's nameservers to Cloudflare (Free).
2.  **Enable Email Routing**:
    *   In Cloudflare Dashboard -> **Email** -> **Email Routing**.
    *   Create a custom address `contact@chandugoud.com`.
    *   Set destination to `your.personal.email@gmail.com`.
3.  **Result**:
    *   Emails sent to your professional address arrive in your personal inbox.
    *   *Note*: Replying *as* the professional email is harder with this method.

---

**Summary Checklist**:
- [ ] Code pushed to GitHub.
- [ ] Site deployed on Vercel.
- [ ] Domain purchased (Namecheap/GoDaddy ~ $10/year).
- [ ] Domain connected to Vercel.
- [ ] Zoho Mail set up for `contact@chanduakula.com` (or similar).
