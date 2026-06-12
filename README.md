# AfiaCloud — Nuxt Template

Nuxt 3 static-generated project for AfiaCloud Hosting.

## Quick Start
```bash
npm install
npx nuxt generate   # outputs to /.output/public
```

## Deploy to AfiaCloud
1. Go to **Dashboard → Hosting → Create**
2. Select **Nuxt** framework
3. Upload this folder or paste your GitHub repo URL
4. AfiaCloud runs: `npx nuxt generate` → `/.output/public`

## Key Config
- `nuxt.config.ts`: `ssr: false` + `nitro.preset: 'static'`
- Full static generation (no Node.js server needed)
- Output: `/.output/public`
