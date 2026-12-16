# Project Cover System 1.0

Home, Project Viewer and Design System Lab share the same cover renderer. Existing CSS illustration studies and image entries are compatible. Homepage geometry remains 16:10; the existing detail cover remains 2:1. No project data changes are required.

## Add a real work cover

Put an authorized cover in `v2/media/projects/<slug>/cover.webp`. For company material with unconfirmed permission, put it under the ignored `v2/local-preview/` instead, and register the entry in `v2/local-preview/projects.js` with `localOnly: true`. Do not commit private assets, and check `git ls-files` and `git check-ignore` before staging. Client-side preview rules are not access control; keep the local server on loopback.

```js
cover: {
  type: 'image',
  src: 'media/projects/personal-trainer/cover.webp', // example only; not supplied
  alt: 'Personal Trainer app interface overview',
  tone: 'sand',       // sage | sand | blue | ink
  fit: 'cover',       // homepage/Lab: cover | contain
  focus: [50, 50],    // horizontal, vertical percentages (0–100)
  detailFit: 'contain',
  detailFocus: [50, 50],
  fallback: 'phones'  // browser | phones | type | orbit
}
```

- `cover` fills the frame and may crop; `contain` keeps the full image with background visible. Hover zoom is disabled on contain cards.
- Missing fit defaults to cover. Detail defaults to the card fit, except legacy local-only entries default to contain in the detail viewer. Missing focus defaults to center; detail inherits card focus.
- Image paths must be relative to v2, with no traversal, external URLs, spaces, encoded characters, query strings or fragments. Use simple lowercase ASCII filenames. Supported extensions: WebP, PNG, JPG/JPEG, AVIF, SVG and GIF. Use trusted image assets only.
- A missing, invalid, or failed image uses the category illustration (or the configured fallback) with COVER UNAVAILABLE. A real illustration study retains COVER STUDY. Image failure does not disable the card link.
- Recommended export: 1600 × 1000 px (16:10), WebP, roughly 150–350 KB where quality allows. These are design targets, not hard validation. Preserve the source artwork separately. UI screens can be composed into a 16:10 canvas or shown with contain.
- Image loading is eager for the first two cards, lazy for later cards; motion respects the existing reduced-motion rules.

## Verification

Open `/v2/?preview=local`, `/v2/`, `/v2/lab/` and an existing project detail. Check image, filtering, card links, fallback and responsive layout. Test changes to local registry using a backup and restore afterward. No public deployment or Git staging is performed by this update.
