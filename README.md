# DED Studio Official Website (`dedstudio.deducia.com`)

Official web frontend for **DED Studio** by **Deducia, Inc.** (`https://dedstudio.deducia.com`), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lenis.

## Architecture & Highlights

- Pure true-OLED `#000000` design language with sculpted `#111113` matte surfaces, `Fraunces` editorial-calligraphic display headlines, `Inter` body typography, and compact solid-dark Apple pill controls
- Large frameless, borderless curved `<video>` showcases (`Hero`, `Features`, and 9-item edge-faded `Showcase` carousel) with zero outer card borders and an optional blur-backdrop cinema lightbox
- Weighted damped Lenis smooth scrolling paired with bidirectional Framer Motion scroll-blur sections, theatrical video aperture openings, and liquid `layoutId` controls
- Interactive Studio Playground with live wallpapers, corner radius, padding, backdrop blur, shadow depth, motion blur, and aspect-ratio switching (`16:9`, `9:16`, `1:1`, `4:3`)
- Direct Windows `.exe` installer download (`v1.0.0`, SHA-256 verified) and Microsoft Store integration (`9P8V09H9G2SJ`)
- Live scannable **₹50 UPI QR Donation System** (`+91 9259471728`) with quick-pick amounts, custom INR input, 1-click copy, and 1-tap mobile UPI deep link
- Full suite of routes: `/`, `/download`, `/support`, `/privacy`, `/terms`, `/changelog`, and `/donate`
- Direct support contact: [`kabirnile@gmail.com`](mailto:kabirnile@gmail.com)

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Import `kabirnile/ded-studio-frontend` in Vercel.
2. Framework Preset: **Next.js** (Root Directory: `.`).
3. Optional Environment Variable:
   - `NEXT_PUBLIC_UPI_ID` — Overrides the default UPI VPA (`9259471728@ybl`) used to generate the ₹50 UPI QR payload for `+91 9259471728`.
4. Custom domain: `dedstudio.deducia.com`.

## Related Repositories

- Desktop Application (`v1.0.0`): [`kabirnile/ded-studio`](https://github.com/kabirnile/ded-studio)
- Direct Windows Installer: [`DED-Studio-Setup-1.0.0-x64.exe`](https://github.com/kabirnile/ded-studio/releases/download/v1.0.0/DED-Studio-Setup-1.0.0-x64.exe)
- Microsoft Store: [DED Studio (`9P8V09H9G2SJ`)](https://apps.microsoft.com/detail/9P8V09H9G2SJ)
