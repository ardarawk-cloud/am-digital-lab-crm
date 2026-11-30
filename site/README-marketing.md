# NADMO STUDIO — Central Marketing Hub
Updated 2026-11-30. Official home: https://nadmo.id.

## Single marketing source
- `site/marketing-hub.js` owns two public catalogs: `projects` (portfolio) and `campaigns` (promotion carousel).
- `site/marketing-hub.css` owns the portfolio styling. Do not touch checkout or CRM to update marketing.
- `site/index.html` loads the catalog before `site/app.js` so the existing slider controls use the current campaigns.
- To change which projects are promoted, edit the `campaigns` list once and deploy the public Worker/Assets from `site/`. In-house projects, client sites, and betas must be labeled honestly.

## Portable ad placements on other NADMO properties
Add this HTML at the intended location:
```html
<div data-nadmo-ad-slot></div>
<script defer src="https://nadmo.id/marketing-hub.js"></script>
```
For a particular project instead of rotation:
```html
<div data-nadmo-ad-slot data-nadmo-ad-brand="BALI WEDDING DJ"></div>
<script defer src="https://nadmo.id/marketing-hub.js"></script>
```
The script injects small standalone CSS for embeds. This does not automatically edit existing subdomain websites or create paid-ad billing. Existing sites must add the embed once.

## Publishing and privacy controls
- All marketing changes are sourced in GitHub `ardarawk-cloud/am-digital-lab-crm`.
- The public production Worker is `am-digital-lab` with Static Assets `./site`, domain `nadmo.id`. A GitHub commit alone may NOT deploy production; confirm Wrangler/Cloudflare deployment receipt.
- Never link internal Papa Sauce Lab reports containing owner access keys or publicize customer data.
- Do not claim beta/prelaunch integrations are live payment systems.
- Work/project status and commercial messaging must be verified before promotion.
- Keep Arakkadabra excluded from active scope; no stock-ready Original Bali promotion.
- Do not change legal details, checkout pricing, CRM, or account bindings as part of marketing updates.

## Advertising inquiries
The central landing page routes new promotion and digital service requests to `+62 822-4797-2288`. This version is a public promo catalog, not an authenticated advertising dashboard or payment gateway.
