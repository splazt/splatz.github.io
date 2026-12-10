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
