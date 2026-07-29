# JeeSun Technologies Pvt. Ltd — Website

Marketing website for **JeeSun Technologies Pvt. Ltd**, showcasing three flagship products and the services around them.

**Products**
- **School Management System** — admissions, fees, attendance, exams, report cards, parent communication
- **Jewellery Billing & Inventory System** — live-rate estimates, making/wastage, HUID, old-gold exchange, stock, GST
- **Supermarket Billing & POS System** — barcode POS, live inventory, offers, loyalty, offline-first

**Services** (Services section on the landing page)
- Software implementation · Customization · Data migration · Training · Annual Maintenance (AMC) · Cloud hosting

## Structure

```
jeesun-website/
├── index.html                 # Landing page (hero, products, services, platform, stats, contact)
├── school-management.html     # Product deep-dive
├── jewellery-billing.html     # Product deep-dive
├── supermarket-billing.html   # Product deep-dive
├── brand.html                 # Brand identity — logo, variations, colour, type, mockups
└── assets/
    ├── css/style.css          # Full design system (light + dark themes)
    ├── js/main.js             # Theme toggle, scroll reveals, counters, hero canvas, form
    └── logo/
        ├── jeesun-logo.svg        # Original supplied logo (PNG data)
        ├── jeesun-logo-source.png # Honest copy of the original
        ├── jeesun-logo.png        # Crest, charcoal, transparent bg
        ├── jeesun-logo-white.png  # Crest, white (for dark backgrounds)
        ├── jeesun-logo-blue.png   # Crest, brand blue
        ├── jeesun-appicon.png     # White crest on blue squircle — used as nav/footer mark
        └── jeesun-favicon.png     # Favicon (blue squircle)
```

## Brand & design

- **Logo:** the client's own **triangular crest** (interlocking blades around a central spear). Supplied as an image and processed into transparent black / white / brand-blue versions plus an app-icon tile and favicon. See `brand.html` for the full system: 10 variations + mockups. To regenerate the colour/tile variants from a new source image, re-run `process_logo.py`.
- **Colour:** Deep Royal Blue `#155EEF` (primary) · Electric Cyan `#00B8FF` (secondary) · Sunrise Orange `#FF8A00` (accent) · Charcoal `#1B2433` / Graphite `#47536B` / White neutrals.
- **Type (site):** Bricolage Grotesque (display), Hanken Grotesk (body), Space Mono (data/labels). Brand page wordmark uses Sora (geometric sans) + Inter.
- **Themes:** light + dark, with a toggle (remembers your choice) and OS-preference support.
- **No build step.** Pure HTML/CSS/JS.
- **Colour tokens** live in `assets/css/style.css` in three places — `:root`, the `@media (prefers-color-scheme: dark)` block, and the explicit `:root[data-theme]` blocks. Change a colour in all three.

## Run it

Just open `index.html` in a browser. Or serve locally:

```bash
cd jeesun-website
python3 -m http.server 8000
# visit http://localhost:8000
```

## Before you go live — customise these

- **Contact details:** replace `hello@jeesuntech.com` and `+91 98765 43210` (in every page footer + the contact section).
- **Contact form:** currently client-side only (shows a confirmation, doesn't send). Wire `#demo-form` in `index.html` to your email service, Google Form, or CRM.
- **Pricing:** the plan prices are illustrative placeholders — set your real figures.
- **Stats:** the hero/stat numbers are aspirational placeholders — update when you have real ones.
- **Logo:** real JeeSun mark is in `assets/logo/` and wired into the nav, footer and favicon. Export PNG/ICO from the SVGs if a platform needs raster.
- **Domain / SEO:** update `<title>` and `<meta description>` per page as needed.
