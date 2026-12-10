# Analyst Online

Multilingual commercial website for AI training, analytics, automation, dashboards, and part-time analyst services.

Active positioning and project rules live in [`docs/Analyst_Online_vs_OmniDash_updated.md`](docs/Analyst_Online_vs_OmniDash_updated.md).

Production: https://analyst-online.com/ru

## Product Model

- **Analyst Online** is the umbrella brand, public website, SEO platform, trust layer, lead generation system, and service catalog.
- **Main services** are AI/ChatGPT training, AI implementation, workflow automation, Google Sheets/Excel/Apps Script automation, dashboards, analytics consulting, and part-time analyst support.
- **OmniDash** is a secondary productized e-commerce dashboard offer inside Analyst Online, not the primary product.

## Locales And Routes

- Locales: `ua`, `ru`, `ro`, `en`.
- Base routes: `/[lang]`, `/[lang]/services`, `/[lang]/cases`, `/[lang]/blog`, `/[lang]/contact`, `/[lang]/privacy`, `/[lang]/omnidash`.
- Initial AI SEO cluster:
  - `/ru/obuchenie-ai`
  - `/ru/services/ai-dlya-biznesa`
  - `/ru/services/avtomatizatsiya-ai`
  - `/ru/services/ai-google-sheets-excel`

Equivalent UA/RO/EN routes are implemented for locale parity. English AI routes:
`/en/ai-training`, `/en/services/ai-for-business`, `/en/services/ai-automation`,
`/en/services/ai-google-sheets-excel`.

## Tech Stack

- **Framework:** Next.js 16 App Router, TypeScript
- **UI:** Tailwind CSS, shadcn/ui, lucide-react
- **CMS:** Sanity
- **Deploy:** Docker Compose on Ubuntu VPS behind Cloudflare and Caddy
- **Lead capture:** contact form, Telegram notification, Google Sheets append

## Development

Use Node.js 24.24.0 or a newer patched 24.x release. Docker and CI pin 24.24.0.

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

Production deployment and DNS setup are documented in
[`docs/VPS_DEPLOYMENT.md`](docs/VPS_DEPLOYMENT.md).

English CMS content can be seeded with `npm run seed:english` (dry-run), then
`npm run seed:english -- --write`. The import creates missing EN documents in one
transaction and preserves existing documents, including all other locales.

Security overrides update pinned transitive dependencies without downgrading the
site packages. Studio remains on Sanity 5; its separate CLI uses the maintained
8.x release with the updated archive/export APIs. The test suite checks a real
dataset export against a local fixture API to guard against incompatible archive
overrides. Revisit the overrides when upstream dependency ranges include the fixes.

## Content Rules

- All public content should be editable through Sanity for every locale.
- Hardcoded localized copy is kept as a production fallback.
- Do not invent fake cases, screenshots, logos, testimonials, metrics, or business results.
- Use team wording in public copy: "we", "our team", "we help", "we configure".
