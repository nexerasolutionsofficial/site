# Nexera Solutions – Business Consulting Agency Website

A premium, fully responsive, English-only business showcase and WhatsApp lead-generation website for **Nexera Solutions** (Sri Lanka). Built with pure HTML5, CSS3, and vanilla JavaScript — no backend, no build step, no payments, no accounts.

- **Primary tagline:** Your Partner in Business Growth.
- **Secondary tagline:** Strategize. Transform. Grow.
- **Official WhatsApp:** 070-634-7515 → https://wa.me/94706347515

---

## 1. Project Structure

```
nexera-solutions/
├── index.html
├── style.css
├── script.js
├── README.md
├── robots.txt
├── sitemap.xml
└── assets/
    ├── images/
    │   ├── logo.webp              (✅ already included – your original logo)
    │   ├── hero/                  (optional: hero-business.webp)
    │   ├── about/                 (optional: about-business.webp)
    │   ├── services/
    │   └── portfolio/
    │       ├── logos/             logo-design-01.webp ...
    │       ├── cover-photos/      cover-design-01.webp ...
    │       ├── facebook-posts/    facebook-post-01.webp ...
    │       ├── facebook-pages/
    │       ├── facebook-advertising/
    │       ├── whatsapp-business/
    │       ├── google-location/
    │       ├── business-cards/
    │       ├── business-profiles/
    │       ├── websites/
    │       └── competitor-analysis/
    ├── videos/
    │   └── nexera-promo.mp4       (⬅ upload your 13 MB video here later)
    ├── documents/
    │   └── service-catalogue.pdf  (⬅ upload your PDF catalogue here later)
    └── icons/
        └── favicon.png
```

---

## 2. Create a GitHub Repository

1. Go to https://github.com and sign in.
2. Click **New repository**.
3. Name it (e.g. `nexera-solutions`), set it to **Public** (required for free hosting), and click **Create repository**.
4. Click **uploading an existing file**, then drag all files and folders of this project into the page.
5. Wait for all uploads to finish, then click **Commit changes**.

> **File size note:** GitHub limits individual files to **25 MB** via the web uploader (100 MB absolute hard limit). Your ~13 MB MP4 is fine. If you ever add larger videos, use Git LFS or host the video externally and update the path in `script.js` (see Section 11).

## 3. Connect a Static Hosting Provider

**Recommended: Cloudflare Pages** (free, fast, generous limits — no business-website restrictions).

1. Sign in at https://pages.cloudflare.com.
2. Click **Create project → Connect to Git** and select your GitHub repository.
3. Build settings: **None** (no build command, output directory = root `/`).
4. Click **Save and Deploy**. Your site will be live on a `*.pages.dev` URL.

> GitHub Pages can technically host this site, but GitHub's terms restrict sites that primarily run an online business, so a commercial static host such as Cloudflare Pages, Netlify, or Vercel is recommended for a business website.

## 4. Upload the Original Logo

✅ **Already done** — your original logo is included at `assets/images/logo.webp` (white padding automatically cropped, colours and proportions untouched).

If you ever need to replace it: rename your original file to `logo.webp` and upload it to `assets/images/`. No code changes are needed.

## 5. Update Company Name & Tagline Styling

The header, mobile menu, and footer brand lockup is in `index.html` (class `brand-lockup`). Colours and spacing are in `style.css`:

- `.brand-name .nexera` → navy `#003B67`
- `.brand-name .solutions` → orange `#FF7015`
- `.brand-tagline` → uses `word-spacing: 6px` so **BUSINESS CONSULTING AGENCY** stays clearly separated. On small screens it reduces automatically.

## 6. Update Package Prices

Open `script.js` → the `packagesData` array. Change `price` (displayed on the card), `priceShort` (used in the comparison table and form), and each package's `waMessage` (WhatsApp text). The pricing cards, comparison table, contact form options, and WhatsApp messages all update automatically from this one array.

> Current prices: Basic **LKR 10,000/=**, Standard **LKR 50,000/=**, Premium **LKR 100,000/=**.

## 7. Update Service Descriptions

In `script.js`, edit the `servicesData` array (title, description, icon, category). Services render automatically into the Services grid with working category filters and WhatsApp enquiry buttons.

## 8. Add Portfolio Images

1. Put your design images in the matching `assets/images/portfolio/...` folder (e.g. `assets/images/portfolio/logos/logo-design-01.webp`).
2. In `script.js`, find the `portfolioData` array and add an `image` property to any item:

```javascript
{ cat: "logos", icon: "pen-tool", title: "Real Client Logo", industry: "Retail",
  desc: "Original logo designed by Nexera Solutions.", g: ["#003B67", "#FF7015"],
  image: "./assets/images/portfolio/logos/logo-design-01.webp" }
```

Once an `image` path is set, that tile automatically renders your real image (lazy-loaded) instead of the labelled concept tile — no other code changes needed. To add completely new items, copy an existing line and give it a unique title.

## 9. Manually Upload the Promotional Video (13 MB)

1. In your GitHub repository, open the `assets` folder → `videos` folder (create `assets/videos` via **Add file → Create new file** named `assets/videos/.gitkeep` if it doesn't exist).
2. Rename your original video file to exactly: **`nexera-promo.mp4`** (must already be MP4 format).
3. Upload it into `assets/videos/` and **Commit changes**.
4. Re-deploy (Cloudflare Pages auto-deploys on every push).

That's it — the player, preview frame, and controls will work automatically. **No code changes are required.**

## 10–14. Video Tips

- **No thumbnail needed:** the browser shows a native first frame of the video once metadata loads.
- **Missing file:** until the video is uploaded, visitors see an elegant branded navy fallback screen — never a broken player.
- **Vertical video:** the container automatically adapts to portrait layout (max-width 380px, 9:16) using the video's real dimensions.
- **Future videos:** add entries to the `videoConfig`/portfolio data in `script.js`, or duplicate the video-shell markup in `index.html` with a new `source` path.
- **External hosting:** to use YouTube/Vimeo/another host later, change `videoConfig.source` in `script.js` to the external MP4 URL (e.g. a direct Cloudflare Stream/R2 link).

## 15. Add Genuine Testimonials

Only add testimonials you have real permission to publish (name, business, photo, feedback, rating). Then add a new section to `index.html` before the FAQ section. Until then, the section is intentionally absent — the website never shows fake reviews.

## 16. Update WhatsApp Contact Details

In `script.js`, edit `brandConfig.whatsappNumber` (format: `94706347515`, no `+`). **Every** WhatsApp button, the floating button, the sticky mobile bar, the form, and the footer update automatically.

## 17. Edit Pre-filled WhatsApp Messages

Each button carries a `data-wa-message="..."` attribute in `index.html`, and packages/services have `waMessage` values in `script.js`. Edit the text in either place to change what appears pre-filled in WhatsApp.

## 18. Add Social Media Links

In `script.js`, fill in the URLs inside `brandConfig.socialLinks` (facebook, instagram, linkedin, tiktok, youtube). Icons in the footer appear automatically once a URL is set — they stay hidden until then.

## 19. Upload the Service Catalogue PDF

1. Rename your catalogue to `service-catalogue.pdf`.
2. Upload it to `assets/documents/`.
3. The **Download PDF Catalogue** button activates automatically (it is disabled until the file is detected). To change the filename, update the button's `href` in `index.html` and the check path in `initPdfButton()` in `script.js`.

## 20. Connect a Custom Domain

In Cloudflare Pages: **Project → Custom domains → Set up a custom domain** and follow the DNS prompts. Then update `brandConfig.websiteUrl` in `script.js` and the canonical/OG URLs in the `<head>` of `index.html`.

## 21. Update SEO Metadata

In `index.html` `<head>`: title, meta description, keywords, canonical URL, and Open Graph URLs. Update `sitemap.xml` by replacing `https://www.nexerasolutions.lk/` with your real domain. Do not invent a domain — update these only after your domain is live.

## 22. Publish Future Changes

Edit any file → commit & push to GitHub → Cloudflare Pages redeploys automatically within a minute.

## 23. Troubleshooting

| Problem | Fix |
|---|---|
| Logo not showing | Confirm the file is exactly `assets/images/logo.webp` (lowercase, `.webp`). |
| Video not playing | Confirm the file is exactly `assets/videos/nexera-promo.mp4` and is a real MP4 (H.264/AAC plays everywhere). Check the browser console for 404s. |
| PDF button does nothing | File must be `assets/documents/service-catalogue.pdf`; button stays disabled until found. |
| Changes not visible | Hard-refresh (Ctrl+F5) or wait for the deploy to finish. |
| Icons not showing | Lucide loads from a CDN — check the internet connection; everything else works offline. |

---

## Asset Reference List

| Asset | Filename | Folder | Section | Recommended size | Format | Required? |
|---|---|---|---|---|---|---|
| Logo | `logo.webp` | `assets/images/` | Header/footer/favicon | 512×512+ (square) | WebP/PNG | ✅ Included |
| Hero photo | `hero-business.webp` | `assets/images/hero/` | Hero (optional replacement) | 1200×900 | WebP | Optional |
| About photo | `about-business.webp` | `assets/images/about/` | About section | 1000×1000 | WebP | Optional |
| Logo designs | `logo-design-01.webp` … | `portfolio/logos/` | Portfolio | 1200×900 | WebP | Optional |
| Cover photos | `cover-design-01.webp` … | `portfolio/cover-photos/` | Portfolio | 1640×924 | WebP | Optional |
| FB post designs | `facebook-post-01.webp` … | `portfolio/facebook-posts/` | Portfolio | 1080×1080 | WebP | Optional |
| FB page screenshots | `facebook-page-01.webp` … | `portfolio/facebook-pages/` | Catalogue | 1200×900 | WebP | Optional |
| FB ads screenshots | `facebook-ads-01.webp` … | `portfolio/facebook-advertising/` | Catalogue | 1200×900 | WebP | Optional |
| WhatsApp Business shots | `whatsapp-business-01.webp` … | `portfolio/whatsapp-business/` | Catalogue | 900×1600 | WebP | Optional |
| Google Location shots | `google-location-01.webp` … | `portfolio/google-location/` | Catalogue | 1200×900 | WebP | Optional |
| Business cards | `business-card-01.webp` … | `portfolio/business-cards/` | Portfolio | 1200×800 | WebP | Optional |
| Business profiles | `business-profile-01.webp` … | `portfolio/business-profiles/` | Portfolio | 1000×1300 | WebP | Optional |
| Website previews | `website-01.webp` … | `portfolio/websites/` | Portfolio | 1400×900 | WebP | Optional |
| Competitor analysis | `competitor-analysis-01.webp` … | `portfolio/competitor-analysis/` | Catalogue | 1200×900 | WebP | Optional |
| Promo video | `nexera-promo.mp4` | `assets/videos/` | Video section | Original ~13 MB | MP4 | ⬅ Upload manually |
| Catalogue PDF | `service-catalogue.pdf` | `assets/documents/` | Catalogue | Any | PDF | Optional |

## Privacy Note

The contact form builds a WhatsApp message **only when the visitor clicks "Continue to WhatsApp"**. Nothing is stored in databases, repositories, or browser storage. Package prices are informational only — all confirmations, quotations, and payments are arranged directly through WhatsApp. This website has no online payments, carts, checkout, or customer accounts.

## Final upgrade
Original full logo, 21 uploaded sample images, six new vector concept previews, independent autoplay carousels (pause, arrows, dots, swipe, enlarged preview), and 1080 × 1920 promotional video are bundled. Sample feedback is illustrative only. PDF download is hidden pending an approved current catalogue. Open index.html or serve this folder with `python -m http.server 8000`. Confirm the production domain in metadata, robots.txt and sitemap.xml before publishing. External fonts and Lucide icons require internet access. Browser end-to-end testing was blocked by the build environment; test navigation, media and WhatsApp on your own device before deployment.
