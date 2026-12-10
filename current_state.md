# Current state

_Updated 2026-12-10._

- `origin` = `https://github.com/splazt/splatz.github.io.git`. `draft` merged into `main` locally
  (fast-forward, 2026-12-10); `main` and `draft` are identical. **Neither is pushed yet**: pushing
  `main` deploys the live site with the Pretendard/home/bilingual/pruning changes. Sung pushes.
- Repo name has a typo (`splatz` vs `splazt`); blocks the `splazt.github.io` user site and the custom domain.
- Site still noindexed (no `SITE_URL` repo variable).
- 32 projects (Art 17 / Research 16 / Design 10). Categories: Art, Research, Design (Infographics removed).
- Nav: Featured / Projects / About (+ search, KR/EN). No Archive page.
- Bilingual: `/ko/` mirrors every page; all projects + About have Korean texts (Claude drafts, terms reviewed by Sung).
- Korean copy follows Sung's own documents where they exist (About CV, project names, Martian Gardener).
  Checker DIFF on martian-gardener-project and the-latent-room is expected.
- Project cards: title left, year right; no category labels on cards.
- Removed content is backed up outside the repo in `/Users/sung/Cronopioz.com/backup/`
  (`infographics-2026-12-10/`, `projects-2026-12-10/`, `archive-page-2026-12-10/`), each with a restore README.
- Local Node is 18; build needs ≥ 22.12 (run via `npx -y node@22 node_modules/.bin/astro build`). Build passes (80 pages).
