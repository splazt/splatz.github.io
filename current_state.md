# Current state

_Updated 2026-12-10._

- Branch `draft` on `origin` = `https://github.com/splazt/splatz.github.io.git`. Working tree clean;
  **3 local commits not pushed** (project pruning, Archive removal, these notes). Sung pushes.
- `draft` not merged to `main` → live site doesn't have the Pretendard/home/bilingual/pruning changes yet.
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
