# CLAUDE.md

Portfolio site of Sung-A Jang (Sung's Grotto, cronopioz.com). Astro, deployed to GitHub Pages
on every push to `main`. Structure and editing how-tos: `README.md`.

## Working notes — read this first

Four files at the repo root track the project. Two are read and updated **every task**,
two only at **milestones**.

| File | Kind | Read | Update |
|---|---|---|---|
| `current_state.md` | snapshot, overwritten | at the start of every task | at the end of every task |
| `current_task.md` | snapshot, overwritten | at the start of every task | when a task starts, progresses, or ends |
| `state.md` | cumulative log | only when history/context is needed | only after a milestone |
| `tasks.md` | cumulative backlog + done list | only when picking the next task or planning | only after a milestone |

- **current_*.md** are short (aim for under ~30 lines). Replace stale content; don't append history.
- **state.md / tasks.md** are append-mostly. Never rewrite past entries; add a dated entry
  (YYYY-MM-DD) under the latest milestone, and tick/add items in `tasks.md`.
- A **milestone** = something merged/pushed or shipped, a project page added, a design
  decision made, or a go-live step done. When one is reached: append to `state.md`, update
  `tasks.md`, then reset `current_task.md`.

## Site conventions

- Font: Pretendard (self-hosted via the `pretendard` npm package) with OS Korean/Latin sans
  fallbacks. No serif fonts anywhere. Korean content is planned.
- Home page starts directly with the featured work: no intro text, no bio sentence,
  no exhibitions list. Exhibitions/CV live only on the About page (`src/content/pages/about.md`).
- Don't open copy with generic "Sung is …" bio phrasing.
- Work on `draft`; the user pushes. Commit only when asked.
- Check `npm run build` passes before calling a change done.
