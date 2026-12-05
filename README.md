# Proforma Invoice VC2026092805 — VISION ELECTRIC

Interactive web version of the Proforma Invoice issued to **Amdad Trading & Contracting (ABDULLA)**, Doha, Qatar.

| | |
|---|---|
| Live site | https://zoehuavision.github.io/vision-quotation-abdulla/ |
| Document | Proforma Invoice **VC2026092805** |
| Date | 2026/09/28 |
| Seller | FUAN VISION MACHINERY & ELECTRIC CO.,LTD |
| Buyer | Amdad Trading & Contracting, Doha Qatar |
| Terms | EXW Fuan, China · 100% payment before shipment · 30 working days |
| Scope | 70 line items · 1,998 pcs · **USD 11,076.00** |

## Files

```
index.html            page structure (hero, parties, terms, table shell, totals, bank, signatures)
style.css             all visual styling, responsive rules and print layout
data.js               quotation data — items, models, prices (single source of truth)
app.js                renders the item rows, search / category filter, copy-to-clipboard, print
.github/workflows/    GitHub Actions workflow that publishes the page to GitHub Pages
```

Product photos are served from the CDN and referenced in `data.js`.

## Update prices or items

Edit `data.js` only — totals, item count and quantity are recalculated in the browser.
Commit to `main` and the site redeploys automatically.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which publishes the site to
GitHub Pages. The workflow is idempotent: it enables Pages if needed, then deploys the
repository root as a static site. No build step, no dependencies.

## Local preview

Open `index.html` in a browser — no build step, no dependencies.
