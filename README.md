# Our Little World — 2026 (real photo edition)

React 18 + Vite + Framer Motion + Lucide React.

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Your photos and videos
Your uploaded archive contained 115 JPEGs, 4 PNGs, 1 GIF and 3 MP4 videos. I selected 25 distinct photographs and included all 3 videos. The many near-duplicate frames from the October 14 photo sequence were curated so the scrapbook feels intentional rather than repetitive. The selected photos are optimised WebP files in `public/photos/`; videos are in `public/videos/`.

Edit `src/data.js` to change the photo titles, captions, dates, or replace images. Add new images under `public/photos/` and point to them with `/photos/filename.webp`.

The date labels come from the filenames in the uploaded archive. Descriptions are intentionally neutral where the archive did not tell us what an event was.

## Secret note
The Easter-egg accepts 2523, 2325 and 2911. A wrong entry shows a hint about the birthdays and anniversary. This is a playful client-side lock, not real security; for true privacy use host-level password protection/server-side authentication.

## Deployment
Run `npm run build` and deploy `dist/` to Netlify, Vercel, or another static host. Use access control/password protection if you want the whole site private. An unlisted URL alone is not private.
