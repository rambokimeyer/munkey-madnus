---
name: spec-new
description: Draft a new spec in specs/ for a gameplay or feature change in munkey-madnus. Use when the user proposes a mechanic, tweak, enemy, level feature or any change to how the game behaves ("what if the monkey could...", "let's add...", "brainstorm..."), before any gameplay code is written.
argument-hint: <idea in a sentence>
---

# Draft a new spec

Turn an idea into a `draft` spec that someone could implement mechanically once accepted.
Do **not** write gameplay code in this skill.

## Steps

1. **Ground yourself in the current truth.**
   - Read `docs/README.md` (writing rules and prefix registry) and `docs/glossary.md`.
   - Read every `docs/` page the idea touches. Note the rule IDs involved.
   - Search `specs/` and `specs/archive/` for related or conflicting specs. Read their
     **Decisions** sections. If the idea reverses a recorded decision, say so up front.

2. **Pick the number and file name.** Find the highest `NNNN` across `specs/*.md` and
   `specs/archive/*.md` (ignore `_template.md`) and add 1, zero-padded to 4 digits.
   File: `specs/NNNN-short-kebab-name.md`.

3. **Write the spec from `specs/_template.md`.** Status `draft`, today's date.
   - **Problem:** from the player's point of view.
   - **Proposal:** exact values and units, states, edge cases, in the `docs/` style.
     Where a number is a guess, mark it `(starting value, tune in playtest)`.
   - **Doc changes:** the table of every rule added, changed or removed, with the new text.
     New rule IDs continue the page's numbering; never reuse a removed ID. If a new page is
     needed, claim a prefix and list the registry/index updates for `docs/README.md`.
   - **Acceptance criteria:** one line per rule ID, each something a test or a named manual
     check can verify.
   - **Open questions:** everything you had to guess about. Don't hide guesses in the proposal.
   - **Alternatives considered:** at least one real alternative.

4. **Keep it to one change.** If the idea has separable parts, propose splitting it into
   several specs and draft the first.

5. **Report back** briefly: the file path, a two-line summary, and the open questions the
   user needs to answer. Remind them that only they can set the status to `accepted`.

## Don'ts
- Don't edit `docs/` here. Doc edits happen when the spec is implemented.
- Don't set the status past `draft`.
- Don't use terms missing from the glossary; propose glossary additions in **Doc changes**.
