# munkey-madnus

A 2D platformer built with Phaser.

Stack: Phaser 4 (Arcade physics), TypeScript, Vite. Deployed to GitHub Pages on push to `main`.

```bash
npm install
npm run dev      # dev server at http://localhost:5173; `game` is on window in dev
npm run build    # type-check + production build into dist/
```

There are no automated tests yet. To check behavior, drive the dev server with Playwright
(Chromium is preinstalled) and read state through `window.game`.

## How this repo works: docs are the source of truth

- `docs/` describes how the game behaves **right now**. It is the requirements.
  If code and `docs/` disagree, one of them is a bug; ask which one before "fixing" either.
- `specs/` holds **proposed changes** to the docs and code. Nothing in `specs/` is true yet.
- `docs/README.md` defines the writing rules (rule IDs, numbers and units, state tables). Follow it.

## Workflow rules

1. **Read before you change gameplay.** Before touching gameplay code, read the `docs/` pages
   that cover it.
2. **Gameplay changes need an accepted spec.** New or changed behavior goes through
   `specs/` (use the `spec-new` skill). Only the user moves a spec from `draft` to `accepted`.
   Bug fixes that make code match the existing docs don't need a spec.
3. **Docs change in the same commit as the code.** When a spec is implemented, update `docs/`,
   set the spec to `implemented` and move it to `specs/archive/` (use the `spec-implement` skill).
4. **Cite rule IDs.** Tests, commits and comments that enforce a rule name it, e.g.
   `it('MOV-010: early release cuts jump height', ...)`.
5. **No magic numbers.** Gameplay constants live in `src/config.ts`. Some are still
   hardcoded elsewhere; the docs' tuning tables say where. Docs reference the constant name and its current value.
6. **Don't re-decide settled questions.** Check the "Decisions" sections of archived specs
   before proposing to reverse something.

## Skills for this workflow

| Skill | Use it to |
|---|---|
| `spec-new` | Turn an idea into a draft spec in `specs/` |
| `spec-implement` | Build an accepted spec: code, tests, docs update, archive |
| `docs-update` | Write or edit pages in `docs/` in the house style |
| `docs-audit` | Check `docs/` against code and tests and report drift |
