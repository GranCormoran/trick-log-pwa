# Trick Log — PWA

A phone-installable skateboarding trick tracker. Flatground & transition,
log tricks with the date you landed them, see progression, get "next up"
suggestions. Data is stored on-device with `localStorage`.

## Files
- `index.html` — the whole app (HTML + CSS + JS, no build step)
- `manifest.json` — PWA metadata (name, icons, colors)
- `sw.js` — service worker (offline app-shell caching)
- `icons/` — app icons (192, 512, 512 maskable, apple-touch 180)

## Preview locally
Service workers and the manifest need to be served over http(s), not opened
as a `file://`. From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. Use device toolbar / a real
phone on the same network (http://<your-computer-ip>:8000) to feel the mobile layout.

## Get it on your phone (install to home screen)
Host the folder anywhere that serves static files over HTTPS, then open the
URL on your phone:
- **iOS (Safari):** Share → Add to Home Screen
- **Android (Chrome):** menu → Install app / Add to Home Screen

Free static hosts that work well: Netlify (drag-and-drop the folder), GitHub
Pages, Vercel, or Cloudflare Pages. HTTPS is required for install + service worker.

## Notes / possible next steps
- Fonts currently load from Google Fonts (needs network on first load).
  Self-host the .woff2 files for full offline typography.
- Data lives in `localStorage` per device. A future version could add
  export/import (JSON) or sync.
- Bump the `CACHE` version string in `sw.js` whenever you change files so the
  service worker picks up the update.
