# Tasks (cumulative)

Backlog and record of finished milestones. Update only when a milestone is reached.
Day-to-day work goes in `current_task.md`.

## Go live for real (cronopioz.com)

The site is currently **hidden from search engines** on purpose: every page has
`<meta name="robots" content="noindex, nofollow">` and `sitemap.xml` is empty.
This switches off automatically once the repository variable `SITE_URL` is set (see `.github/workflows/deploy.yml`).

- [x] Transfer `blhuillier/cronopioz` → `splazt`; Benjamin has push access.
- [ ] Fix repo name typo: currently `splatz.github.io`, must be `splazt.github.io` for the user site; then `git remote set-url origin https://github.com/splazt/splazt.github.io.git`.
- [ ] Settings → Pages → Source: **GitHub Actions** (re-check after the transfer).
- [ ] Repo → Settings → Secrets and variables → Actions → **Variables**:
  - `SITE_URL` = `https://cronopioz.com`  ← **this removes the noindex** and fills the sitemap
  - `BASE_PATH` = `/`
  - delete `NOINDEX` if it was ever set
- [ ] Settings → Pages → Custom domain: `cronopioz.com`, then tick **Enforce HTTPS**.
- [ ] DNS at the registrar: `A` records for `cronopioz.com` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `CNAME www` → `splazt.github.io`.
- [ ] Verify the domain in Sung's GitHub account (Settings → Pages → Verified domains).
- [ ] Re-run the deploy workflow, then check on the live site:
  - page source has **no** `<meta name="robots" content="noindex`
  - `https://cronopioz.com/robots.txt` lists the sitemap
  - `https://cronopioz.com/sitemap.xml` lists ~55 URLs
  - old links still work (e.g. `/projects/chimera`, `/projects/2017/12/7/ai-docent`, `/aboutsung`)
- [ ] Google Search Console: add `cronopioz.com`, submit `sitemap.xml`.
- [ ] Only then cancel Squarespace (transfer the domain out first if it is registered there).
- [ ] Delete the test copy if it still exists anywhere (`www.benjissi.com/cronopioz/`).

## Content

- [ ] Injury Atlas: The Dossiers — new project page (needs images + text from Sung).
- [ ] Martian Gardener images are extracted from the portfolio PDF (~1900 px) — replace with original files.
- [ ] The Latent Room images are crops of Instagram screenshots (~900 px) — replace with originals; add participants/credits if wanted.
- [ ] Spring Summer Residency Yeonsinnae: add residency period + open studio/exhibition when known (`src/content/pages/about.md`).
- [ ] Confirm with Sung: Felt Seams role (curator/artist?), Iași dates, Bogotá and Breeze 2026 details.
- [ ] Master's thesis PDF (`/s/Sungthesis_finalv.pdf`) was a dead link on Squarespace — add to `public/files/` and fix the link in `src/content/projects/mastersthesis/index.md`.
- [ ] `public/files/02__.pdf` is a 2016 ARKO policy report — keep or remove?
- [ ] Drop the draft pages `home2-1`, `new-cover-page-1`, `projects-1` from consideration (not migrated).

## Housekeeping

- [ ] Delete `_to_delete/` (leftovers, git-ignored).

## Design

- [ ] Add Korean content (font stack is ready: Pretendard + per-OS Korean fallbacks, `word-break: keep-all`).

## Done (milestones)

- 2026-10-10 — Migrated cronopioz.com from Squarespace to Astro; test site hidden from search engines; 2025–26 shows and Martian Gardener works added.
- 2026-12-10 — The Latent Room project + Yeonsinnae residency added.
- 2026-12-10 — Pretendard sans replaces serif; home opens straight on featured work (no intro text, no exhibitions); exhibitions live only in the About CV. Pushed to `draft`.
- 2026-12-10 — CLAUDE.md + working-notes files (state, tasks, current_state, current_task).
