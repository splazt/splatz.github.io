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
  - `https://cronopioz.com/sitemap.xml` lists every page, EN + KO (32 projects since 2026-12-10)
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

## SEO

- [ ] Make the site discoverable under the various (mis)spellings of her name. The site uses **Sung-A Jang** / **장성아**; also cover e.g. Sung A Jang, SungA Jang, Sung-Ah Jang, Sungah Jang, Seong-A Jang, Seonga Jang, Jang Sung-A, Jang Sunga, Chang Sung-A (in `<title>`/meta description, schema.org `Person` JSON-LD with `alternateName`, About page text).
- [ ] Keep her distinguishable from **Sung Jang** (a different person): always use the full name, add `sameAs` links (Instagram, CV, etc.) in the JSON-LD, and don't use "Sung Jang" alone anywhere.

## Housekeeping

- [ ] Delete `_to_delete/` (leftovers, git-ignored).
- [ ] The Korean-vs-English structure checker (`check_ko.py`) only exists in a temporary Claude scratchpad; add it to the repo (e.g. `scripts/`) if it should be kept.

## Design

- [x] Bilingual structure: KR / EN switch, Korean pages under `/ko/`, hreflang + sitemap (2026-12-10).
- [x] Korean texts: About page (`about.ko.md`) and each project (`index.ko.md`) (2026-12-10).
- [x] Project cards: title + year only, no category labels (2026-12-10).
- [ ] Fix the event name "2011 과학창의 연차대회" (Maemying KO) / "과학창의 컨퍼런스" (About KO); Sung knows the real name.
- [ ] English pages still say "Sheraton Grande Walkerhill" (Maemying + About ×2); change to W Seoul Walkerhill if that was the venue, as on the KO pages.
- [ ] Other KO project pages covered by Sung's portfolio (Living Photography, 소리빛, 매밍, 한국의 옛 하늘을 다시 보다 …): switch descriptions to her own Korean wording.
- [ ] Lichenish (*the martian gardener project, part ii*, portfolio pp.4–7): add as a section or its own page.
- [ ] Martian Gardener: page and portfolio differ on 화성의 형상들 size (270 × 120 vs each 50 × 50 cm), 돌봄의 잔흔 dates (2024–2025 vs 2024–) and Bioconstruct sizes (28 vs 27.9 cm); confirm with Sung.
- [x] Graphic for Average Dissertation Length says "Digital Convervancy" — moot: page removed (2026-12-10).
- [ ] Korean UI labels: 리서치 → 연구 done. Still to decide: nav "소개" (Claude suggests 프로필; 어바웃 looks awkward).

## Done (milestones)

- 2026-10-10 — Migrated cronopioz.com from Squarespace to Astro; test site hidden from search engines; 2025–26 shows and Martian Gardener works added.
- 2026-12-10 — The Latent Room project + Yeonsinnae residency added.
- 2026-12-10 — Pretendard sans replaces serif; home opens straight on featured work (no intro text, no exhibitions); exhibitions live only in the About CV. Pushed to `draft`.
- 2026-12-10 — CLAUDE.md + working-notes files (state, tasks, current_state, current_task).
- 2026-12-10 — Bilingual site: KR / EN switch, Korean routes under `/ko/` with English fallback; The Latent Room split into EN + KO.
- 2026-12-10 — Korean texts for all 48 projects + About; open terms reviewed with Sung.
- 2026-12-10 — About CV updated from Sung's latest CV/portfolio (EN/KO); Korean project names and Martian Gardener texts from her own documents. Pushed to `draft`.
- 2026-12-10 — Project cards show title + year only. Pushed to `draft`.
- 2026-12-10 — Pruned projects 48 → 32: Infographics category and 16 pages removed (backups in `../backup/`); Korean World Star kept.
- 2026-12-10 — Archive page removed; nav is Featured / Projects / About (backup in `../backup/`).
- 2026-12-10 — `draft` merged into `main` (local; push to deploy).
