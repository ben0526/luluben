# Case Study System 0.1

- `data/case-studies.js`: optional public narratives, keyed by project ID. A project's `detail.caseStudy` object can override the registry, including local-only projects.
- `js/case-study.js`: safe text and local image rendering. `css/case-study.css`: shared tokens, responsive comparison, gallery, desktop sticky story.
- Block types: `text` (`title`, `text`); `gallery` (`images` array with `src`, `alt`, `caption`); `compare` (`before`, `after`, both with `src`, `alt` and matching image ratios); `story` (`steps` array with `title`, `text`, `image:{src,alt}`). All paths relative to v2/.
- On mobile and reduced motion, story shows a natural sequence of images and text. The comparison slider is keyboard accessible. Use equally sized comparison images.
- Two original studies only; no customer claims, metrics or company materials are introduced. The accounting project has no added narrative unless its private registry supplies one. Do not push unapproved client materials.
- Depends on Prototype Viewer 0.1 and earlier packages. This update replaces only pages/project.html and js/viewer.js. Preserve any local custom edits to these files before replacement.
