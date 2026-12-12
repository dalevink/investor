# Memory

Current memory: [`master`](./app-dev/docs/memory/master.md)


## Memory files

Append one-liners as you build. Not how-it-works docs and not a dump of every trail.
When a change is a meaningful step, append to `Current memory`:

```
- YYYY-MM-DD HH:MM - <short why/what>
```

Keep the newest 50 trail lines and the newest 20 done todos (`- [x]`) in `<slug>.md`. Move the oldest to `memory/<slug>-older.md` (create it on first age-out). Don't list `-older.md` on the index.

`## Files`: files you're in, as md links. Append the list when work moves. Max ~16.


When asked `new memory <slug>`:

1. Create `app-dev/docs/memory/<slug>.md` (trail, `## Files`, `## Todos` at the bottom)
2. Create and switch to branch `memory/<slug>`
3. Set `Current memory` above to that slug (in AGENTS.md)
4. Add the file to [`_memory-index.md`](./app-dev/docs/memory/_memory-index.md)


The `master` branch has memory: [`master`](./app-dev/docs/memory/master.md)
There is no `memory/master` branch.
After merging a memory branch into master, set Current memory back to `master`.

Off-topic work (not the current feature, but shipping with it) goes in [`ride-along`](./app-dev/docs/memory/ride-along.md), commit to the current branch.


## Working style

When we agree what to do in chat, prefer applying the change over long explanation.
Never run production migrations or deploys. You can show the command for a human to run.
At each meaningful edit site, add one line ABOVE the change (prefer not next to):
// trail: YYYY-MM-DD - <short why/what>
Keep at most 10 trail: comments on the same block/symbol. When an 11th would be added, retire the oldest:
- Promote to a normal comment if it still explains something the code alone does not.
- Delete if it only records a moment-in-time change reason (that lives in git).

When asked `see inline`:
- Grep current changes for `// see-inline:` (the rest of the line is the question or instruction)
- Act on each one, then delete the comment.


## Docs

Index can be found in [`app-dev/docs/_docs.md`](./app-dev/docs/_docs.md)

Format links in md: [`short descriptive label`](relative/path) so source view shows name and path; not `src-shared/bcmath/`.


## Layout (the big things)

Back end and front end are both TypeScript. Pages are rendered on the server with Hono JSX; no client-side React yet.

- **`src-app/`** — server
  - **`go/controller/`** - Hono routes; each returns a view wrapped in `Layout`
  - **`go/view/`** - JSX pages and `Layout.tsx` (Tailwind classes)
  - **`start.ts`** - entry point, serves pages and `/built/*` from `built-dev/` (dev) or `built/` (prod)
- **`src-shared/`** — code used by both back end and front end
  - **`bcmath/`** - string-in, string-out decimal maths mirroring PHP bcmath. Use for all money and quantity maths, never JS numbers
- **`src-playground/`** — dev-only scratch pages at `/playground`, own CSS, only loaded in dev ([`playground`](./app-dev/docs/playground.md))
- **`frontend/source/app.css`** — Tailwind entry; scans `src-app/` for classes
- **`built-dev/`**, **`built/`** — dev / prod build output (`app.css`); gitignored
- **`dev-temp/`** — throwaway dev data and screenshots; gitignored
- **`app-dev/`**
  - **`docs/`** - docs and memory


## Commands

- `pnpm dev` — server on http://localhost:3000 (tsx watch) plus Tailwind watch
- `pnpm build` then `pnpm start` — production; `pnpm dev` is development ([`environments`](./app-dev/docs/environments.md))
- `pnpm typecheck`
- `pnpm test` — Vitest, runs `*.test.ts`
