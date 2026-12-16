# Creative Development Showcase 1.0

Open `pages/creative-showcase.html` or the Creative lab project detail link. BikeTrail is an actual development project; its overview is an editable draft based on known development work, not a release or verification claim. No mock screens, real screenshots, live app, GPS requests, external links or private code are bundled. Existing Motion and Prototype Labs are independent demonstrations.

## Optional local screenshot gallery

Only loopback URLs with `?preview=local` load the optional gallery. Before adding files, verify `git check-ignore -v v2/local-preview/creative-showcase/biketrail/project.json` and `git ls-files -- v2/local-preview/creative-showcase` (the latter should print nothing). Do not copy real location trails, user data, keys, account information or unpublished source. Serve on loopback only. This switch is not an access-control mechanism.

Create `v2/local-preview/creative-showcase/biketrail/`, copy `tools/creative-showcase.example.json` there as `project.json`, and supply your own screenshot files. Update each entry with the real filename, dimensions, title and alt text. A missing manifest leaves the gallery empty; invalid manifest or broken images display a notice. Supported: PNG/JPEG/WebP, simple filenames only, up to 40 images. Keep actual images out of public Git until reviewed.

## Test

`node --test v2/tools/creative-showcase.test.mjs`

Only `js/viewer.js` replaces a previous file; it is based on UI Showcase 1.0, with a Creative lab link added. Back up manual edits before applying. Other files are new. No changes to the home page, existing project data, shared style sheets, contact backend or Figma works. The development description can be revised in `data/creative-showcase.mjs` before publication.
