# NNNN: <Title>

- **Status:** draft
- **Created:** YYYY-MM-DD
- **Affects docs:** <pages and rule IDs, e.g. docs/player/movement.md (MOV-003, new MOV-012)>
- **Supersedes / superseded by:** —

## Problem
What's wrong or missing, from the player's point of view.

## Proposal
The new behavior, written in the same style as `docs/`: exact values, units, states, edge cases.

## Doc changes
The exact edits to `docs/`, so implementation is mechanical.

| Rule | Change | New text |
|---|---|---|
| MOV-012 | add | Pressing jump in the air once per airtime applies `DOUBLE_JUMP_VELOCITY` (…) |
| MOV-004 | change | … |

## Tuning constants
| Constant | Value | New or changed |
|---|---|---|

## Open questions
- [ ] …

## Alternatives considered
What else was weighed and why it lost.

## Decisions
Choices made during discussion, with the reason. Future specs read this before reversing them.

## Implementation notes
Code areas likely to change, risks, things to watch.

## Acceptance criteria
Each maps to a test (rule ID in the test name) or a named manual check.
- [ ] MOV-012: …
