---
name: spec-implement
description: Implement an accepted spec from specs/ in munkey-madnus, covering code, rule-ID-tagged tests, the docs/ update and archiving the spec. Use when the user asks to build, implement or "do" a spec, or to make a gameplay change that has a spec.
argument-hint: <spec number or file>
---

# Implement a spec

The goal: after this, the code does what the spec says, tests prove it, `docs/` describes it,
and the spec is archived. All in one change.

## 1. Check it's ready
- Open the spec. Its status must be `accepted`. If it's `draft`, stop and ask the user to
  accept it (or confirm they want to go ahead anyway). Never accept it yourself.
- If any **Open questions** are unchecked, list them and ask before writing code.
- Read every `docs/` page in **Affects docs**, plus `docs/README.md` and `docs/glossary.md`.
- Set the status to `in-progress`.

## 2. Plan before coding
Give the user a short plan: files to change, new tuning constants, tests to add (by rule ID),
and anything in the spec that turned out to be ambiguous or that conflicts with the code.
If the plan reveals the spec is wrong, stop and propose a spec edit instead of improvising.

## 3. Build it
- Gameplay constants go in the tuning config, never inline.
- Prefer pure, Phaser-free logic (state machines, movement math, damage rules) so it can
  be unit-tested without a renderer. Keep Phaser scenes thin.
- Use glossary terms in code names.

## 4. Test it
- One or more tests per acceptance criterion, with the rule ID first in the name:
  `it('MOV-012: double jump is available once per airtime', ...)`.
- Run the full test suite, plus type-check and lint if set up. Report the actual results.
- For criteria that need a manual check, say exactly what to try in-game.

## 5. Update docs/ to match
- Apply the spec's **Doc changes** table exactly. Removed rules keep a struck-through
  heading: `### ~~MOV-004: ...~~ (removed by spec NNNN)`.
- Update tuning-constant tables, state tables, glossary, and the index and prefix registry
  in `docs/README.md` if a page was added.
- If implementation forced a change from the spec, update the spec's **Decisions** section
  and make `docs/` match what was actually built.

## 6. Close it out
- Set the status to `implemented`, tick the acceptance criteria, and `git mv` the spec into
  `specs/archive/`.
- Commit message: `Implement spec NNNN: <title>`, listing the rule IDs touched.
- Summarize for the user: what changed, test results, manual checks to do, and any
  deviations from the spec.
