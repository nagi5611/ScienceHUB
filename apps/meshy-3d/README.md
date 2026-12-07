# RUNA-3D standalone (local dev)

Optional **local Node server** for prototyping Meshy Image-to-3D without Cloudflare Pages.

Production ScienceHUB uses:

- UI: `public/apps/RUNA-3D/`
- API: `functions/api/runa-3d/` (Workers / Pages Functions)

This directory is **not** part of `npm run deploy`, root `npm run build`, or any wrangler deploy script. Run it manually when needed.

## Setup

```bash
cd apps/meshy-3d
npm ci
export MESHY_API_KEY=your_key
npm start
```

Default bind: `127.0.0.1:3920`. Set `HOST=0.0.0.0` to listen on all interfaces. Override port with `PORT`.

## API

- `POST /api/generate` — `multipart/form-data`, field `image` (JPEG/PNG/WebP/GIF, max 20MB)
- `GET /api/jobs/:id` — poll job status