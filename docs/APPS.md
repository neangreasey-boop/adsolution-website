# REASEY Apps — download pages

The `/apps` section lists REASEY applications and gives each downloadable app its own page
at `/apps/<slug>` with a **demo video**, **documentation** (features, quick start,
requirements, licence) and **download** buttons.

Everything is driven by one file: **`lib/data/apps.ts`**. No page code needs to change to add,
update or remove an app.

## Add a new app

1. Copy an existing entry in `lib/data/apps.ts` and change the fields.
   - `slug` becomes the URL: `reasey-myapp` → `https://adsolution.men/apps/reasey-myapp`
   - `license.type`: `"free"` or `"trial"` (shown as a badge and used by the Free / Free trial filter)
   - `status`: `"available"` (gets a page) or `"coming-soon"` (card only, no page)
2. Add the icon: `public/apps/<slug>/icon.png` (256×256 PNG).
3. Build: `npx next build`. The new page and its sitemap entry are generated automatically.

## Add a demo video

Upload the demo to YouTube (Public or Unlisted) and copy the video ID — the part after `v=`
in `https://www.youtube.com/watch?v=XXXXXXXXXXX` — into `demo.youtubeId`.

The player loads nothing from YouTube until the visitor presses play, and uses the
privacy-enhanced `youtube-nocookie.com` domain. `public/_headers` already allows it in the CSP
(`frame-src https://www.youtube-nocookie.com`, `img-src https://i.ytimg.com`).

## Add a PDF user guide (optional)

Put it at `public/apps/<slug>/guide.pdf` (must be under 25 MB) and set
`guidePdf: "/apps/<slug>/guide.pdf"`. A "User guide (PDF)" button appears in the
Documentation section.

## Host the installer files

**Cloudflare Pages cannot serve files larger than 25 MB**, and the installers are 28–207 MB,
so the `.exe` files must be hosted elsewhere. Paste each direct link into `downloads[].url`.
While `url` is empty the page shows "Download link coming soon" plus a "Request download"
email link.

Recommended — **GitHub Releases** (free, up to 2 GB per file, no DNS changes):

1. Create a **public** repository, e.g. `reasey-apps` (it can contain only a README — the
   app source code stays private).
2. Releases → *Draft a new release* → tag `dubber-pro-v3.9.0` → attach the `.exe` files → Publish.
3. Right-click each attached file → *Copy link address* and paste it into `downloads[].url`, e.g.
   `https://github.com/<user>/reasey-apps/releases/download/dubber-pro-v3.9.0/REASEY_Dubber_Pro_Setup_v3.9.0.exe`

Alternative — **Cloudflare R2** (pay-as-you-go storage, no egress fees). Use the bucket's
public `r2.dev` URL, or a custom subdomain such as `download.adsolution.men` (that adds one
DNS record; MX/TXT email records are not affected).

## Release checklist (per new version)

- [ ] Update `version`, `fileName` and `size` in `lib/data/apps.ts`
- [ ] Upload the new files and update `downloads[].url`
- [ ] Update features / quick start if anything changed
- [ ] `npm run lint && npx tsc --noEmit && npx next build`
- [ ] Commit and push — Cloudflare Pages redeploys automatically
