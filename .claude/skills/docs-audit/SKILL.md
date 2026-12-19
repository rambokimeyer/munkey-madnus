---
name: docs-audit
description: Audit munkey-madnus docs/ against the code, tuning config, tests and specs, and report drift. Use when the user asks to check, verify or audit the docs, asks "are the docs up to date", before a release or milestone, or after a batch of changes.
argument-hint: "[docs page or area, default: all]"
---

# Audit docs/ for drift

Find where `docs/` (the source of truth), the code, the tests and `specs/` disagree.
**Report only.** Don't fix anything unless the user then asks.

## Checks

1. **Rules vs code.** For each rule in scope, find the code that implements it. Flag:
   - rules with no implementation
   - code behavior that contradicts a rule
   - gameplay behavior in code that no rule describes

2. **Values.** Every value named in docs must match the tuning config. Flag mismatches,
   constants in docs that don't exist, and magic numbers in gameplay code that should be
   tuning constants.

3. **Tests.** Search tests for each rule ID. Flag rules with no test, tests citing rule IDs
   that don't exist or were removed, and tests whose assertions contradict the rule.

4. **Specs.**
   - Specs in `specs/` marked `implemented` (should be archived).
   - Archived `implemented` specs whose **Doc changes** aren't reflected in `docs/`.
   - `in-progress` specs with no recent work (list them so the user can decide).

5. **Doc hygiene.**
   - Duplicate or reused rule IDs, gaps in the prefix registry or index in `docs/README.md`.
   - Terms used but not in the glossary, and glossary terms used inconsistently.
   - Vague rules (no values, "should", "feels"), TODOs, missing state tables.

## Report format

Group by severity and include file paths, line numbers and rule IDs:

- **Contradictions:** docs and code disagree. Say which side looks right, if you can tell,
  and why, but leave the decision to the user.
- **Missing coverage:** untested rules, undocumented behavior.
- **Hygiene:** style and bookkeeping issues.

End with a count per category and the three fixes you'd do first.
