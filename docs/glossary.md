# Glossary

Canonical terms. Use them exactly in docs, specs, code names and tests.
Add a term here before using it anywhere else.

| Term | Meaning |
|---|---|
| Tile | The unit of level geometry. 1 tile = TBD px. |
| Frame | One simulation step at 60 fps (≈16.67 ms). |
| Grounded | The player is standing on a solid surface this frame. |
| Coyote time | Time after leaving a ledge during which a jump is still allowed. |
| Jump buffer | Time before landing during which a jump press is remembered and fires on landing. |
| I-frames | Invulnerability time after taking damage. |
| Rule | A numbered behavior in `docs/`, e.g. `MOV-004`. |
| Spec | A proposed change in `specs/`. Not true until implemented. |
