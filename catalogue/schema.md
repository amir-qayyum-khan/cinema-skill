# Catalogue schema

Source of truth for `scripts/lib/catalogue.mjs`. Each category is one JSON file
(`<category>.json`) holding an array of entries.

## Entry (all categories except `conflicts`, `tools`)

| Field | Type | Rule |
|---|---|---|
| `id` | string | kebab-case, unique across ALL files |
| `name` | string | display name |
| `category` | string | equals the file basename (e.g. `lenses`) |
| `definition` | string | 1-2 plain sentences |
| `effect` | string | what it does to the viewer |
| `when_to_use` | string | |
| `phrasing` | string | prompt phrase for the general target (one phrase, not tags) |
| `tool_notes` | object, optional | `{ kling?, flow?, runway? }` -> string, only where behaviour differs |
| `mistakes` | string[] | may be empty |
| `intensity` | `[{ level, phrasing }]`, optional | required for `atmosphere` entries, at least 3 levels |
| `ask` | `{ question, options: string[] }`, optional | 2-4 options; the skill adds "you choose" |
| `example_prompt` | string | full general-target prompt using this entry (the website reuses it) |
| `sources` | `[{ url, title, verified_on }]` | at least 1; `verified_on` is `YYYY-MM-DD` and must not be stale |

## `conflicts.json`

`[{ a: id, b: id, reason, fix }]`. `a` and `b` must be existing entry ids.

## `tools.json`

```
{ kling|flow|runway|general: {
    order: string[], max_words, negative_prompt: bool, durations, aspects,
    special_controls: string[], models?: string[], notes: string[],
    sources: [{ url, title, verified_on }]
} }
```

## Validation

`npm run validate` requires at least 150 entries in total and rejects
duplicate ids, missing or stale sources (older than 365 days), category/file
mismatches, atmosphere entries with fewer than 3 intensity levels, and
conflicts that reference unknown ids.
