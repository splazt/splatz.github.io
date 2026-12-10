# Current state

_Updated 2026-12-10._

- Branch `draft`, pushed to `origin` = `https://github.com/splazt/splatz.github.io.git`. Everything committed and pushed (see `git log`).
- `draft` not merged to `main` → live site doesn't have the Pretendard/home/bilingual changes yet.
- Repo name has a typo (`splatz` vs `splazt`); blocks the `splazt.github.io` user site and the custom domain.
- Site still noindexed (no `SITE_URL` repo variable).
- Bilingual: `/ko/` mirrors every page; all 32 projects + About have Korean texts (Claude drafts, terms reviewed by Sung).
- Local Node is 18; build needs ≥ 22.12 (ran it via `npx -y node@22`).
- About CV, Korean project names and Martian Gardener KO texts follow Sung's own documents (see `state.md`). Checker DIFF on martian-gardener-project and the-latent-room is expected.
- Project cards: title left, year right; categories removed from cards (still in Projects filters and on project pages).
- Archive page removed (committed on `draft`, not pushed); nav = Featured / Projects / About. Backup in `../backup/archive-page-2026-12-10/`.
- Build passes.
- 16 projects removed (8 Infographics + 8 others), Infographics category dropped; committed on `draft`, not pushed. Backups in `../backup/` (outside the repo).
