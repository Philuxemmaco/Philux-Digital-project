# PHILUX DIGITAL website

The PHILUX DIGITAL company website is a static, multi-page Astro 5 project. It is designed for production deployment on Vercel and uses the domain `https://philuxdigital.com/` as its canonical origin.

## Technology

- Astro 5 + TypeScript
- Tailwind CSS 4 via the Vite plugin
- Static site generation (`dist/` output)
- Node.js 22.x
- Formspree for the project enquiry form

## Local development

```bash
npm install
npm run check
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Vercel project settings

- Framework preset: Astro
- Root directory: repository root (the directory containing this `package.json`)
- Node.js: 22.x
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

Connect the GitHub repository to Vercel. Pushes to feature branches should create Preview deployments; the protected production branch should be the only branch configured to deploy to the official domain.

## Environment configuration

`PUBLIC_FORMSPREE_ENDPOINT` may be set in the Vercel project environments. The current fallback endpoint is retained in the source as `https://formspree.io/f/xblzyqno`. Confirm ownership, email notification settings, and domain restrictions for this endpoint in the PHILUX DIGITAL Formspree account before production. Do not store private credentials or `.env` files in Git.

## Enquiry form behaviour

The project enquiry form sends submissions to Formspree. It collects project enquiry information and does not subscribe visitors to a newsletter. A real submission test and an inbox delivery check are required before public launch.

## Search and AI-search readiness

The project includes per-page titles and descriptions, canonical URLs, Open Graph and X/Twitter metadata, structured data for the business, website, services and relevant pages, a `robots.txt` file, and a sitemap listing the 17 public content URLs. Ensure the production domain is crawlable (without Vercel preview protection or `noindex`), then submit the sitemap through Google Search Console and Bing Webmaster Tools after domain verification.

GEO is treated as content clarity and entity consistency—not special AI-only tags. Keep company name, services, location, contact details, examples, authorship and service descriptions accurate and consistent across the website and trusted business profiles. Do not publish invented reviews, customer outcomes, case studies or certifications.

## Launch checklist

1. Run `npm run check` and `npm run build` on Node.js 22.x.
2. Confirm the Formspree endpoint, notification recipient, spam controls and submission archive in the account; send a real test enquiry.
3. Confirm the WhatsApp number, email address, LinkedIn page and Calendly booking URL.
4. Check every page and internal link on desktop and mobile.
5. Attach `philuxdigital.com` and `www.philuxdigital.com` to the Vercel production project; use the apex domain as canonical and redirect `www` to it.
6. Update only the required web DNS records at the registrar/DNS provider. Preserve MX, TXT, DKIM, SPF and DMARC records used for email.
7. Verify HTTPS, redirects, contact form delivery, sitemap and robots file on the official domain.
8. Verify domain ownership in Google Search Console and Bing Webmaster Tools; submit `https://philuxdigital.com/sitemap.xml` and review indexing reports.
9. Add analytics only after selecting the product and updating this privacy notice to describe it accurately.

## Main public routes

- `/`
- `/services/` and five individual service pages
- `/our-work/`
- `/about/`
- `/founder/`
- `/insights/` and four initial articles
- `/contact/`
- `/privacy-policy/`

## Content integrity

Demonstration builds must remain labelled as demonstrations. Do not convert examples into client-result claims without evidence. Keep business details and third-party integrations aligned with their actual configuration.
