# Current state

_Updated 2026-12-10._

- Branch `draft`, pushed to `origin` = `https://github.com/splazt/splatz.github.io.git`. Bilingual (KR/EN) work + all Korean texts committed and pushed.
- `draft` not merged to `main` → live site doesn't have the Pretendard/home/bilingual changes yet.
- Repo name has a typo (`splatz` vs `splazt`); blocks the `splazt.github.io` user site and the custom domain.
- Site still noindexed (no `SITE_URL` repo variable).
- Bilingual: `/ko/` mirrors every page; all 48 projects + About have Korean texts (Claude drafts, terms reviewed by Sung).
- Local Node is 18; build needs ≥ 22.12 (ran it via `npx -y node@22`).
- About page (EN/KO) updated 2026-12-10 from the 2027 TEMI portfolio bio, the TEMI 입주신청서 CV and the Doksan CV: committed on `draft`, not pushed yet.
- KO project titles use the Korean names in Sung's CV (15 projects incl. muru2, 세레민 spelling; About demos line): committed on `draft`, not pushed.
- KO Martian Gardener page now uses Sung's Korean portfolio texts and work titles: committed on `draft`, not pushed. Checker DIFF on it is expected (paragraph counts follow the portfolio).
- Build passes.
