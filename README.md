# DED Studio Official Website (`dedstudio.deducia.com`)

Official web frontend for **DED Studio** by **Deducia, Inc.** (`https://dedstudio.deducia.com`), built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Obsidian dark aesthetic with cobalt-blue accents (`#0052EE` / `#6D9EFD`) matching the DED Studio butterfly mark
- Responsive mobile-first & desktop horizontal demo carousel with per-card play/pause controls
- Alternating showcase sections highlighting auto-zoom, silky cursor animation, dynamic webcam bubble overlays, and timeline editing
- Interactive Studio Playground with live wallpapers, corner radius, padding, shadow, motion blur, and aspect-ratio switching (`16:9`, `9:16`, `1:1`, `4:3`)
- Direct Windows `.exe` installer download (`v1.0.0`, SHA-256 verified) and Microsoft Store integration (`9P8V09H9G2SJ`)
- Live scannable **₹50 UPI QR Donation System** (`+91 9259471728`) with quick-pick amounts, custom INR input, 1-click copy, and 1-tap mobile UPI deep link
- Full suite of routes: `/`, `/download`, `/support`, `/privacy`, `/terms`, `/changelog`, and `/donate`

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel (1-Click)

1. Import `kabirnile/ded-studio-frontend` in Vercel.
2. Framework Preset: **Next.js** (Root Directory: `.`).
3. Optional Environment Variable:
   - `NEXT_PUBLIC_UPI_ID` — Overrides the default UPI VPA (`9259471728@ybl`) used to generate the ₹50 UPI QR payload for `+91 9259471728`.
4. Add custom domain `dedstudio.deducia.com` in Vercel Project Settings -> Domains.

## Related Repositories

- Desktop Application (`v1.0.0`): [`kabirnile/ded-studio`](https://github.com/kabirnile/ded-studio)
- Direct Windows Installer: [`DED-Studio-Setup-1.0.0-x64.exe`](https://github.com/kabirnile/ded-studio/releases/download/v1.0.0/DED-Studio-Setup-1.0.0-x64.exe)
- Microsoft Store: [DED Studio (`9P8V09H9G2SJ`)](https://apps.microsoft.com/detail/9P8V09H9G2SJ)
