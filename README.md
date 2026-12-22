# JeeSun Technologies Pvt. Ltd — Website

Marketing website for **JeeSun Technologies Pvt. Ltd**, showcasing three flagship products and the services around them.

**Products** — each page is written from the product's own codebase, not from a brochure.

| Page | Product | Source repo |
| --- | --- | --- |
| `school-management.html` | **School Management System** — 24 modules: admissions, students, teachers, employees, attendance, academics, timetable, examinations, homework, LMS, fees, accounting, payroll, library, hostel, transport, inventory, communication, leave, events, certificates, alumni, reports, parent portal, users & roles | `JeeSun-SMS` |
| `jewellery-billing.html` | **Jewellery Billing & Inventory System** — purity-wise rate master and history, making-charge master, counter calculator, sales/purchases/returns, tagging and stock verification, full ledgers, GST filing (GSTR-1, GSTR-3B, HSN), 8 exportable reports | `js-jewellery` |
| `textile-shop-management.html` | **Textile Shop Management** — bilingual (தமிழ்/English) GST billing: counter POS, returns and exchange, sizes and colours, barcodes and labels, weighted-average stock costing, purchases, outstanding, expenses, reports | `textile-shop-management` |

`supermarket-billing.html` is kept only as a redirect stub to `textile-shop-management.html`, so old links and bookmarks don't 404.

**Services** (Services section on the landing page)
- Software implementation · Customization · Data migration · Training · Annual Maintenance (AMC) · Cloud hosting

## Structure

```
jeesun-website/
├── index.html                      # Landing page (lead-in, banner, products, compare, services, why, contact)
├── school-management.html          # Product deep-dive
├── jewellery-billing.html          # Product deep-dive
├── textile-shop-management.html    # Product deep-dive
├── supermarket-billing.html        # Redirect stub → textile-shop-management.html
├── brand.html                      # Brand identity — logo, variations, colour, type, mockups
└── assets/
    ├── css/style.css               # Full design system (light + dark themes)
    ├── js/main.js                  # Theme toggle, scroll reveals, counters, hero canvas, form
    ├── photos/                     # Licensed banner photography (Pexels)
    ├── screens/                     # Real application screenshots (see below)
    └── logo/
        ├── jeesun-logo.svg          # Original supplied logo (PNG data)
        ├── jeesun-logo-source.png   # Honest copy of the original
        ├── jeesun-logo.png          # Crest, charcoal, transparent bg
        ├── jeesun-logo-white.png    # Crest, white (for dark backgrounds)
        ├── jeesun-logo-blue.png     # Crest, pre-lemon blue (kept for history; unused)
        ├── jeesun-logo-lemon.png    # Crest, lemon gradient, transparent bg
        ├── jeesun-appicon-lemon.png # Lemon crest on near-black squircle — the nav/footer mark
        ├── jeesun-favicon-lemon.png # Favicon
        ├── jeesun-appicon.png       # Previous mint-on-dark tile (kept for history; no page uses it)
        ├── jeesun-favicon.png       # Previous favicon
        ├── process_logo.py          # Original variant builder (hard-coded Mac path)
        └── make_lemon.py            # Builds the three lemon marks from jeesun-logo-source.png
```

## Brand & design

- **Logo:** the client's own **triangular crest** (interlocking blades around a central spear). The site uses the **lemon** variants — `make_lemon.py` rebuilds all three from `jeesun-logo-source.png`. The earlier mint-on-dark tile is still in the folder and `brand.html` still documents the mint system, so that page needs its own pass before it matches the site.
- **Colour:** lemon `#F2D024` with warm cream neutrals. **Lemon is a fill colour only** — at `#F2D024` on white it is about 1.6:1, far under any readable threshold. Anything that is *type* uses `--accent-ink` `#8A6E00` instead (`#EBD98A` in dark). If you add a rule that paints text with `var(--brand)` or `var(--saffron)`, it is wrong; use `var(--accent-ink)`.
- **Dark slabs:** `--slab` / `--slab-ink` / `--slab-soft` / `--slab-accent` stay dark in **both** themes. Use them for the contact aside and the CTA band. They exist because those two blocks used `var(--ink)` as a background and `var(--band-paper)` as text, which collapsed to light-on-light in dark mode.
- **Product hues:** `--school` `#A3860A` · `--jewel` `#8C7B1E` · `--textile` `#7D8A1C` (set as `--accent` at the top of each product page). These are deliberately dark golds, not lemon, because the product hue is used as **text** — product numbers, the "Explore →" links, chips, tick marks and bill totals. `--market` is kept as the old alias.
- **Type (site):** Bricolage Grotesque (display), Hanken Grotesk (body), Space Mono (data/labels). Brand page wordmark uses Sora (geometric sans) + Inter.
- **Themes:** light + dark, with a toggle (remembers your choice) and OS-preference support.
- **No build step.** Pure HTML/CSS/JS.
- **Colour tokens** live in `assets/css/style.css` in three places — `:root`, the `@media (prefers-color-scheme: dark)` block, and the explicit `:root[data-theme]` blocks. Change a colour in all three.
- **Cache busting:** `style.css` is linked with `?v=14` on every page, the favicon with `?v=4`. Bump them on all pages together whenever the stylesheet or mark changes.

## Run it

Just open `index.html` in a browser. Or serve locally:

```bash
cd jeesun-website
python3 -m http.server 8000
# visit http://localhost:8000
```

## Keeping the copy honest

Product claims on this site are deliberately limited to what the three repos actually do. Things that are **not** claimed, because they are not built:

- **Jewellery:** no live market rate feed (rates are entered per metal/purity with an effective date), no HUID or hallmark field, no old-gold exchange, no savings schemes, no repair/karigar jobs, no stone-and-diamond valuation, no barcode tag printing.
- **School:** messages are composed and queued in a communication log; no SMS, email or WhatsApp gateway is wired up yet, and the parent-portal payment is a mock. Both are implementation-time integrations.
- **Textile:** offline billing and synchronisation (modules 18–19) are built but switched off, and the GST report is a summary of the shop's own documents, not a GSTR-1 or GSTR-3B.
- **Textile, counters:** there is no counter entity in that codebase — "counter" is only language for the POS screen. Its tiers therefore count **user accounts**, not counters. js-jewellery *does* have one (`counter.model.js`, `counterId` on sales), so the jewellery tiers may keep counting counters.
- **Across all three:** nothing enforces a pricing tier. The tiers are sales packaging; what limits a client today is per-module role permissions, and those are applied in the browser's menu, not the API. Consolidated reporting across several shops is not built either — every query in the textile app is tenant-scoped.

If a repo gains one of these, update the matching page and this list together.

### Screenshots

`assets/screens/*.webp` are real captures of the three applications, four per
product, shown in the "Inside the app" section of each product page. They were
taken from each app running locally on demonstration data, so no customer,
student or shop appearing in them is real:

| Product | Shop / school shown | Screens |
|---|---|---|
| School | Sri Velan Matriculation School | dashboard, fees, examinations, accounting |
| Jewellery | JS Jewellers | dashboard, rate master, GST filing, tagging |
| Textile | Demo Textiles | dashboard, counter billing, barcodes, the same bill in Tamil |

Captured at 1280px wide and saved as WebP (~48 KB each, 600 KB for all twelve).
When a screen changes in a product, recapture it at the same width and keep the
caption beside it true.

### Photography

The four banner photos in `assets/photos/` are from **Pexels**, under the
[Pexels licence](https://www.pexels.com/license/): free for commercial use, no
attribution required. The small "Photo: Pexels" credit in the corner of each
banner is courtesy, not obligation — delete it if you prefer.

| File | Shows | Pexels ID |
|---|---|---|
| `banner-home.webp` |  Shop owner in her own stocked store | 6949788 |
| `banner-school.webp` | Schoolgirls in uniform during a lesson | 3231358 |
| `banner-jewellery.webp` | A wall of gold bangles on display | 8886968 |
| `banner-textile.webp` | Cloth merchant among his sarees | 40841168 |

They are stock, not your customers. If you can photograph a real client shop —
with their written permission — swap these out: same filenames, 1600×700, WebP
at quality ~76, and nothing else needs to change.

## Before you go live — customise these

- **Contact details:** replace `hello@jeesuntech.com` and `+91 98765 43210` (in every page footer + the contact section).
- **Contact form:** currently client-side only (shows a confirmation, doesn't send). Wire `#demo-form` in `index.html` to your email service, Google Form, or CRM.
- **Pricing:** the plan prices are illustrative placeholders — set your real figures. The *contents* of each tier now follow the real module boundaries, so only the numbers need changing.
- **Office address:** the footer and contact block both say only "Tamil Nadu, India". Put the real registered address in.
- **`brand.html`:** rebuilt in lemon. Its swatch names, HEX and RGB are generated from the design system's `tokens/color.json`, so they cannot drift from the stylesheet again.
- **Domain / SEO:** update `<title>` and `<meta description>` per page as needed.
