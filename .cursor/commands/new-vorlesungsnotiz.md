# /new-vorlesungsnotiz

For Becky: create a **Vorlesungsnotiz** in Notion only (no repo, no `students/`). Shell like [26.11.2026 - Suchen und Sortieren I](https://app.notion.com/p/42bc4e4e5e4580049009ddc21ab0bcdf): optional blue **Übung →** (only when a matching sheet exists), gray **Vorlesung:** + PDF, then your notes.

German titles and labels. Read `notion://docs/notion-flavored-markdown-spec` before writing Notion content.

## 1. Collect (ask only for what is missing)

- **Fach** — one of: `Programmieren`, `Staatsrecht`, `Informatik`, `Mathe`, `Verwaltungshandeln`, `Polizeiliche IT-Kompetenzen` (aliases below)
- **Thema** (optional but usual) — short German lecture title after the date, e.g. `Suchen und Sortieren I`
- **Übungsnummer** (optional) — e.g. `11` or `08`, when you want a specific **Aufgabe** under VIF → Übungen (if omitted, match by Thema / search)
- **Vorlesungs-PDF** (optional) — file path from the chat attachment or Downloads

Do **not** ask the user for a Notion URL of the Übung. Resolve it automatically (§4).

If **Thema** is omitted, page title is **only** today’s date `DD.MM.YYYY` (creation day, Europe/Berlin).

## 2. Parent page (Vorlesungsnotizen)

All parents live under **Vorlesungsnotizen - 1. Semester**. Resolve with `notion-search` when ids drift.

| Fach (user says) | Parent page title in Notion | Typical parent id |
|------------------|-----------------------------|-------------------|
| `Programmieren` | Programmieren 1 | `3ecc4e4e-5e45-8016-b06ada8daca86968` |
| `Staatsrecht` | Staatsrecht | `3ecc4e4e-5e45-80fe-a770-d71e7e5579e2` |
| `Informatik` | Einführung in die Informatik | `3edc4e4e-5e45-80fd-a258-d5b312038a5e` |
| `Mathe` | Mathematische Grundlagen der Informatik | `3ecc4e4e-5e45-8091-92ed-ebcd5032fc83` |
| `Verwaltungshandeln` | Verwaltungshandeln | `3ecc4e4e-5e45-80b3-aa51-e915e94e009d` |
| `Polizeiliche IT-Kompetenzen`, `Polizeispezifische IT-Kompetenzen`, `IT-Kompetenzen` | Polizeiliche IT-Kompetenzen | `3ecc4e4e-5e45-8024-b284-d93889f70f79` |

## 3. Page title (date at creation time)

Use **today** when the command runs, timezone **Europe/Berlin**, format **`DD.MM.YYYY`**.

- With Thema: `DD.MM.YYYY - <Thema>`
- Without Thema: `DD.MM.YYYY`

Do not invent a lecture date from the PDF unless the user gives one explicitly.

## 4. Link to the matching Übungsblatt (VIF only)

**VIF → Übungen - 1. Semester** has exercise pages only for these Fächer:

| Vorlesungs-Fach | Übungen folder page | Typical id |
|-----------------|---------------------|------------|
| `Programmieren` | Programmieren | `40fc4e4e-5e45-8066-99d0-e6561780777f` |
| `Informatik` | Informatik (*Grundlagen der Informatik*) | `40fc4e4e-5e45-8068-9560-ff5ce16b2b64` |
| `Mathe` | Mathe (*Mathematische Grundlagen der Informatik*) | `40fc4e4e-5e45802688a3c01483665f88` |

**No Übungen folder** for: `Staatsrecht`, `Verwaltungshandeln`, `Polizeiliche IT-Kompetenzen` → **never** add the blue Übung callout on the Vorlesungsnotiz.

### Find the Aufgabe page

Only when the Fach is **Programmieren**, **Informatik**, or **Mathe**:

1. `notion-fetch` the Übungen folder from the table above (child `<page>` list = all `Aufgabe …` pages).
2. If **Übungsnummer** was given: pick the child whose title starts with `Aufgabe <NN>` / `Aufgabe <NN> -` (allow `2` vs `02`).
3. Else if **Thema** was given: pick the child whose title **best matches** the Thema (same words, or lecture topic ⊆ sheet title, e.g. Thema `Suchen` ↔ `Aufgabe 08 - Suchen`).
4. Else: `notion-search` with `Aufgabe` + keywords from Thema, scoped under the Übungen folder (`page_url` on that folder).
5. **Exactly one** clear match → use it. **Zero** matches → no link. **Several** → ask Becky for **Übungsnummer**, then retry.

### What to write on the pages

| Situation | Blue callout `Übung →` on Vorlesungsnotiz | Gray `Vorlesung:` callout | Back-link on Aufgabe page |
|-----------|-------------------------------------------|---------------------------|---------------------------|
| Fach without Übungen bucket | **omit** | yes | — |
| Fach with bucket, **no** Aufgabe found | **omit** | yes | — |
| Fach with bucket, Aufgabe **found** | `Übung →` + **mention** of that page | yes | top callout: `Vorlesung →` + mention of the new note (add or update, same pattern as Programmieren 11) |

Never invent an Aufgabe. Never link to a guessed page.

## 5. Parent fetch (before create)

`notion-fetch` the Fach **parent** (§2). You need an **anchor** for where the new subpage block belongs in the Inhaltsverzeichnis:

1. Under `### Inhaltsverzeichnis`, find every child `<page url="…">…</page>` **above** the first `---` (ignore pages below `---`, synced blocks, and databases).
2. **Anchor** = the opening line of the **last** such `<page …>` block (copy exactly from fetch). If there are **no** lecture notes yet, anchor = the line `### Inhaltsverzeichnis` (or the blank line immediately after it).

New entries always go **directly under that anchor** — newest at the bottom of the list, **still above** `---`.

## 6. Create the note page

`notion-create-pages`:

- **Parent:** the Fach parent `page_id` from §2.
- **`position`:** `{ "type": "after_content", "anchor": "<anchor from §5>" }` so the parent’s child-page block is inserted **after the latest Vorlesungsnotiz**, not at the very end of the page (which can land below `---`).
- **`full_width`:** `false`.
- **Properties `title`:** the title from §3.

**Body** — pick one template:

**A) With Übung link** (Programmieren / Informatik / Mathe, Aufgabe found):

```markdown
<p />

<callout icon="/icons/document_gray.svg" color="blue_bg">
Übung → <mention url="AUFGABE_PAGE_URL">Aufgabe title</mention>
</callout>

<p />

<callout icon="/icons/graduate_lightgray.svg" color="gray_bg">
Vorlesung:

</callout>

<p />
```

**B) Without Übung** (no Übungen bucket, or no matching Aufgabe, or Staatsrecht / Verwaltungshandeln / IT-Kompetenzen):

```markdown
<p />

<callout icon="/icons/graduate_lightgray.svg" color="gray_bg">
Vorlesung:

</callout>

<p />
```

**PDF:** if attached, `notion-create-file-upload` → POST to `upload_url` → `<pdf source="file-upload://…" />` **inside** the gray callout after `Vorlesung:`.

Do **not** pre-fill lecture notes, solutions, or exam answers.

### Inhaltsverzeichnis placement (verify)

Creating with `parent.page_id` also adds a **child `<page url="…">` block** on the parent. You do **not** add that block with `insert_content` and a URL (Notion rejects it).

1. `notion-fetch` the parent again after create.
2. **OK** if the new block sits **immediately after** the previous last Vorlesungsnotiz and **before** `---`.
3. **Wrong** if it appears **after** `---`, after synced blocks, or at the page bottom → `notion-update-page` on the **parent**, `update_content`: **in one call**, (a) remove the misplaced `<page url="NEW_ID">…</page>` from where it landed, (b) reinsert the **same** tag (same url + title text) **after** the §5 anchor — i.e. directly under the latest note, still above `---`. Use two `content_updates` entries if needed.

Subpage link text should match the note title (e.g. `04.12.2026 - Codierung`).

## 7. Reply

Four bullets: **Fach** and full page title, **Notion URL**, **Inhaltsverzeichnis** updated (yes/no), **Übung** (linked Aufgabe title + URL, or “no Übungen folder”, or “no matching Aufgabe”). Mention PDF if skipped. Do not commit unless asked.