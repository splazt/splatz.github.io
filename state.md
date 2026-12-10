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
