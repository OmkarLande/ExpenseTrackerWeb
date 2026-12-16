# Finny Web (`finny.ogom.in`)

Public Next.js (App Router, TypeScript, static export) landing site, privacy policy, and account deletion pages for **Finny**, built with OG UI (`@og-ui/react`, `@og-ui/tokens`, `@og-ui/core`).

## Local development

```bash
npm install
npm run dev
```

## Build & preview static export

```bash
npm run typecheck
npm run build
npx --yes serve out
```

`npm run build` emits a plain static folder at `out/` (`output: 'export'` and `trailingSlash: true`).

## Deployment

Deploy `out/` to any static host:

- **Caddy / VPS:** point `file_server` root at `out/`.
- **Vercel:** Framework Preset `Next.js` (or static output directory `out`).
- **GitHub Pages:** publish the contents of `out/` on push to `main`.

## Configuration & waitlist wiring

All public configuration lives in `src/config/site.ts`:

- `WAITLIST_ENDPOINT`: read from `NEXT_PUBLIC_WAITLIST_ENDPOINT` in `.env` (copy `.env.example`). POST URL, e.g. an n8n webhook. Submits JSON `{ "email": "...", "source": "finny-landing" }`. When empty (`""`), the form shows a calm status message without breaking.
- `TESTERS_GROUP_URL`: Google Group opt-in URL. The "Join with Google Group" link remains hidden until set.
- `SITE.supportEmail`, `SITE.playStoreUrl`, `SITE.mcpEndpoint`, `SITE.url`: update placeholders before publishing.

No cookies, third-party trackers, or analytics scripts are loaded on this website.

## Replacing screenshot placeholders

Replace the generated placeholders in `public/screens/` with real Android screenshots using the exact same filenames:

| File | Target aspect ratio / recommended size | Slot |
|---|---|---|
| `public/screens/hero-dashboard.png` | 9:19.5 (`540×1170` or `1080×2340`) | Hero dashboard screen |
| `public/screens/quick-add-widget.png` | 9:19.5 (`540×1170` or `1080×2340`) | Quick add & home-screen widgets |
| `public/screens/categories-monthly.png` | 9:19.5 (`540×1170` or `1080×2340`) | Categories & monthly tracking |
| `public/screens/email-reports.png` | 9:19.5 (`540×1170` or `1080×2340`) | Scheduled email reports |
| `public/screens/ask-ai-mcp.png` | 9:19.5 (`540×1170` or `1080×2340`) | AI assistant / MCP preview |

## License

No license file is included yet; add a `LICENSE` file once you choose a license for this repository.
