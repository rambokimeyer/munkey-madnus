# Specs: proposed changes

A spec proposes a change to the game: to `docs/` and usually to the code. Nothing in a spec
is true until it's implemented and its changes are in `docs/`.

## Lifecycle

```
draft → accepted → in-progress → implemented → (moved to archive/)
   ↘ rejected → (moved to archive/)            superseded → (moved to archive/)
```

| Status | Meaning | Who sets it |
|---|---|---|
| `draft` | Being written or discussed | Anyone |
| `accepted` | Approved to build as written | **The user only** |
| `in-progress` | Being implemented | Implementer |
| `implemented` | Built, tested, `docs/` updated | Implementer |
| `rejected` | Decided against; keep the reasoning | The user |
| `superseded` | Replaced by a later spec (link it) | Anyone |

## Conventions

- File name: `NNNN-short-kebab-name.md`, numbered upward across `specs/` and `specs/archive/`.
- One behavior change per spec. Split big ideas.
- Start from [_template.md](_template.md). The **Doc changes** section must list every rule ID
  added, changed or removed, with the new text.
- Before accepting, resolve or explicitly defer every open question.
- Archived specs are history: don't edit them except to add a `superseded by` link.
