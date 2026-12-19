---
name: docs-update
description: Write or edit pages in docs/ (the munkey-madnus source of truth) in the house style, with rule IDs, exact values and state tables. Use when creating a new docs page, documenting existing behavior, adding glossary terms, or fixing docs that are vague or wrong.
argument-hint: <page or topic>
---

# Write or edit docs/

`docs/` describes how the game behaves **now**. Follow `docs/README.md`; this skill is the
checklist for applying it.

## Before writing
- Read `docs/README.md`, `docs/glossary.md` and the page you're editing.
- **Is this a behavior change?** If the text would describe something the game doesn't do
  yet, stop: that's a spec (`spec-new`), not a docs edit.
- **Documenting existing behavior?** Read the code and tuning config and describe what it
  actually does. If what it does looks unintended, don't document the bug as a rule: flag it
  to the user and ask which is right.

## New page
- Copy `docs/_template.md`. Put it in a folder that fits (`player/`, `world/`, `enemies/`…).
- Claim a rule prefix: check the registry in `docs/README.md` so it's unique, then add the
  page to both the index and the registry.

## Every rule must
- Have an ID `PREFIX-NNN`, continuing the page's numbering, never reusing an old ID.
- Describe one observable behavior.
- Give exact values with units, naming the tuning constant: `` `DASH_SPEED` (480 px/s) ``.
- Use glossary terms. Add new terms to the glossary first.

## Also check
- Anything with states has a state table.
- Interactions with other systems are covered as rules or in **Edge cases**.
- Feel and motivation go in **Intent**, not in rules.
- No "should", "might" or "TODO" in rules. Unknowns go to the user as questions.

## Finish
Summarize what changed by rule ID. If you found code that contradicts the docs, list it
rather than silently changing either side.
