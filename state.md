# State (cumulative)

Project history and decisions. Append a dated entry after each milestone; read only when
context is needed. Current snapshot: `current_state.md`.

## 2026-10-10 — Migration
- cronopioz.com migrated from Squarespace to Astro (content collections, one folder per project).
- Test deploys hidden from search engines (`PUBLIC_NOINDEX`, empty sitemap) until `SITE_URL` is set.
- 2025–26 shows and Martian Gardener works added (images extracted from portfolio PDF).

## 2026-12-10 — Latent Room + residency
- The Latent Room project page (images are Instagram crops, to be replaced).
- Spring Summer Residency Yeonsinnae added to the CV.

## 2026-12-10 — Typography and home page
- Decision: sans only. Pretendard Variable (Latin + Hangul, dynamic subsets, self-hosted);
  fallbacks SF/Apple SD Gothic Neo, Segoe/Malgun Gothic, Roboto/Noto Sans KR.
- Decision: home opens on the featured grid, no text. Exhibitions shown only in the About CV;
  `Shows.astro` and `src/data/exhibitions.ts` removed.
- Repo transferred to `splazt`, but named `splatz.github.io` (typo). Local `origin` now points
  there; `draft` pushed. Not yet merged to `main`.

## 2026-12-10 — Bilingual site
- Decision: English keeps the root URLs (old Squarespace links still work); Korean under `/ko/`.
- Per-project Korean text in `index.ko.md`; pages without one fall back to English with a note.
- Page bodies moved to `src/views/`, shared by both languages; UI strings in `src/lib/i18n.ts`.

## 2026-12-10 — Korean texts for every page
- All 48 projects have `index.ko.md` and the About page has `about.ko.md`. Claude drafted them,
  in the style of Sung's own Latent Room text; Sung reviewed the open terms.
- Decision: her name is 장성아 in Korean copy and credit lines; English citations
  (`lang="en"`) keep "S. Jang". Other people's names stay romanized.
- Decision: Korean names for places and organizations where they exist (디자인놀이터, 금천예술공장,
  플래툰 쿤스트할레, 오픈크리에이터즈, 다할미디어, 한국문화기술연구소 …); some work and event
  titles stay in English. "Tymbal" stays as tymbal.
- Fact fixes: Muru fair is "Glocal Content Fair 2015" (EN + KO); Korean pages give the 2011
  venue as W 호텔 워커힐 (EN still says Sheraton Grande Walkerhill).
- UI label: category Research = 연구 (was 리서치).

## 2026-12-10 — About CV, Korean names from Sung's own documents
- About (EN/KO): bio replaced with the wording in the 2027 TEMI portfolio; KO 주요 전시 follows the
  TEMI 입주신청서; other CV sections from the Doksan CV (`SungPortfolio_1121_doksan_v3.pdf` pp.38–40).
  New: 2027 shows, Red Arrow, 2011 Artist Lab residency, 2026 selections, press section, workshops.
  Exhibitions now list the year on every line, like the other sections.
- Fact fixes: Verdant Echoes is a two-person show (About + Martian Gardener page, EN/KO); Buddha in the
  Heart was at 국립광주과학관; Biomimetic Kinetic Orchestra is 2011; Living Photography was shown at
  both W Seoul Walkerhill and Hackerspace Seoul; IRP = Independent Research Project, Space Hyeong.
  2005/2007 student shows kept on purpose.
- Decision: Korean copy uses Sung's own Korean wording (CV, portfolio, applications) wherever it exists;
  Claude translates only the rest. Applied to 15 project titles (화성 정원사 프로젝트, 소리빛, 이상한 나라의 무루 …;
  테레민 → 세레민) and to the Martian Gardener page texts and work titles.
- Pushed to `draft` (`ec7380c`). Not yet merged to `main`.

## 2026-12-10 — Project cards
- Decision: thumbnails show only the title (left) and year (right). Category labels (Art / Research /
  Design & Dev / Infographics) removed from cards: they repeated the Projects filters and boxed the
  work into types. Categories remain in the filter buttons and on each project page.
- Pushed to `draft` (`968d774`). Not yet merged to `main`.

## 2026-12-10 — Pruned projects (48 → 32)
- Decision: removed 16 project pages (EN + KO) and their images.
  - All 8 Infographics: abandonedpets, alcohol, average-dissertation-length, lifeexpectancykorea,
    nkminerals, northsouthkorea, smoking, sung-bikes. The `Infographics` category is gone too
    (CATEGORIES, content schema enum, i18n labels, README); filters are now Art / Research / Design.
  - 8 others: 100-deadliest-plane-crashes, taxi-ad-hanbit-medical-center, agentfruitflies,
    procreationcycle, infinity-sketch, recursion, kintexsigns, dahal-identity.
- Kept on purpose: korea-world-star-series (Seoul Arts Center campaign; Sung decided to keep it).
- Backups outside the repo, each with a README on restoring: `../backup/infographics-2026-12-10/`,
  `../backup/projects-2026-12-10/`. Old URLs of removed pages now 404.

## 2026-12-10 — Archive page removed
- Decision: dropped `/archive` and `/ko/archive` (year-by-year text list of projects). With 32 projects
  the Projects grid already shows every title + year, so the page repeated it. Nav is now
  Featured / Projects / About (+ search). Also removed from sitemap, 404 page, i18n, CSS, README.
- Backup outside the repo, with a README listing every line to restore: `../backup/archive-page-2026-12-10/`.
  Old `/archive` links now 404.

## 2026-12-10 — Merged `draft` into `main`
- Fast-forward merge, local only; pushing `main` deploys everything since `fcf8fde` (Pretendard, home,
  bilingual site, Korean texts, About CV, cards, pruning, Archive removal).
