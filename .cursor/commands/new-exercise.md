# /new-exercise

For teachers: add an exercise (one exercise sheet) with its tasks for one student. Layout and writing rules: [`students.mdc`](../rules/students.mdc). Example to copy the style from: `students/becky/computer-science/exercises/exercise-04-branching/` (code) or `students/becky/mathematical-foundations/exercises/exercise-04-logic-ii/` (written).

## 1. Collect (ask only for what is missing)

- **Student** (e.g. `becky`) and **subject** (e.g. `computer-science`)
- **The sheet:** the original text, pasted as-is (any language)
- **Exercise number and title** from the sheet, in English (e.g. sheet 04 about branching → `04`, `Branching`)
- **Tasks:** one short English title each, in sheet order (e.g. `File folders, Triangle, Date`)
- **Language** (e.g. Java, or `Written` for math / Informatik sheets without programs)

## 2. Scaffold (never build folders by hand)

```bash
node students/scripts/new-exercise.mjs --student <student> --subject <subject> \
  --number <NN> --title "<title>" --tasks "<title 1>, <title 2>" --language <language>
```

Same `--number` again adds tasks to an existing exercise. The script updates every index page and the landing page.

## 3. Fill every `TODO`

Everything is written in English. A sheet in another language is translated faithfully: same meaning, every number and value exactly as on the sheet.

| File | Content |
|------|---------|
| Exercise `README.md` | The story, then every new idea of the sheet explained **like for a 6-year-old** (real-life picture → tiny example → "in task NN_k you use it to …"), words to know, source. Prefer `> [!PICTURE]` boxes and Mermaid / Markdown tables over image files |
| Task `README.md` | The task from the sheet, translated faithfully into English · simply said, one step per line · test examples (input → expected output, include the borders) · helpers in `<details>` · done when |
| `my-solution/` | **No code / no filled answers.** Only `README.md`: the file and class name to create, exact run commands, and empty spaces for written answers. The student starts alone |
| `tests.json` | 4–10 black-box tests (typed input → printed output), tagged by part. Rules: "Tests" in [`students.mdc`](../rules/students.mdc). Written-only parts may use `"tests": []` |
| `solution/` | See **Programming vs written solutions** below |

Code (and printed text) is English too: class names, variable names, comments and everything the program prints.

### Programming vs written solutions

**Programming** (Java, … — Programmieren / computer-science with code):

- Put the sample program in `solution/` (only place for code).
- `solution/README.md`: exact run commands · short walkthrough of *why* the code works · **real** output of every test example · common mistakes.

**Written** (Mathematical Foundations, Informatik, proofs, truth tables, circuits on paper, … — no runnable program):

- `solution/` holds only `README.md` (plus a sketch file only if the sheet needs one).
- `solution/README.md` must **teach how you got there**, not only show the final answer. A beginner should be able to redo the work by reading the steps alone.
- Shape of the walkthrough:
  1. Aim in one sentence (what we must show / find).
  2. **Rules / recipes on the table** when more than one tool exists (name them).
  3. Tiny numbered steps — **one idea per step** (one rewrite, one row, one bit, one clause).
  4. At each choice: **what you see → which rule matches → why that rule (not another) → apply**.
  5. After each important step: a short *why* or a mini-check.
  6. Show intermediate values (partial formulas, half-filled table rows, nibbles, …).
  7. Final answer boxed clearly at the end.
  8. Common mistakes table.
- Do **not** dump a finished table or formula with “therefore done”. Build it. Same numbers and letters as the sheet. The **thinking process** (available rules → choose → why) matters as much as the answer.

## 4. Verify

- Check that `my-solution/` holds only its `README.md`.
- **Programming:** compile and run every `solution/` file; paste real output into each `solution/README.md`; `make test-task TASK=<NN_k> SOLUTION=1` passes.
- **Written:** re-read every `solution/README.md` — a beginner must understand each small step; empty `tests.json` is OK when there is nothing to run.
- `make site` must report 0 broken links.

## 5. Notion — VIF Fachrichtung Polizei → Übungen

After the repo exercise is ready, mirror it in Notion so Becky can work through the sheet there. **Notion is a workbook, not a second copy of `solution/`.** Never paste finished answers, walkthroughs, or repo `solution/README.md` text. Never invent task solutions when the sheet or lecture is unclear — empty placeholders only.

**Language:** Everything in the repo stays **English** (section 3). The **Notion page is German** — same wording as the PDF/sheet where possible, short UI labels in German. Do not copy English task `README.md` prose onto Notion.

Use the Notion MCP (`notion-search`, `notion-fetch`, `notion-create-pages`, uploads/attachments as needed).

### Where the page lives

Under **VIF Fachrichtung Polizei → Übungen**, create (or update) a child page in the subject bucket that matches the repo `--subject`:

| Repo `--subject` | Notion folder under Übungen |
|------------------|----------------------------|
| `mathematical-foundations` | **Mathematische Grundlagen der Informatik** |
| `informatik` | **Grundlagen der Informatik** |
| `computer-science` | **Programmieren** |

**Page title (German):** `Aufgabe NN - <Titel wie auf dem Übungsblatt>` (e.g. `Aufgabe 11 - Suchen und Sortieren I`, `Aufgabe 08 - Methoden II`). Same `NN` as the sheet. Not the English scaffold title (`Searching and Sorting I`).

### Page layout (top to bottom)

1. **Callout (Hervorhebung)** at the top  
   - Text: `Vorlesung →` and, when found, a **mention link** to the matching Vorlesungsnotiz.  
   - Search **Vorlesungsnotizen** for a lecture note that fits this sheet (same Übung number, chapter, or topic).  
   - Mathe → notes under **Mathematische Grundlagen**; Informatik → **Informatik Grundlagen**; Programmieren → **Programmieren 1**.  
   - If none fits: one short German line naming the lecture/topic (e.g. `Thema: Suchen und Sortieren I`) — **no link**.  
   - On the Vorlesungsnotiz page, add `Übung →` with a mention back to this Aufgabe page when you create a new one.

2. **Embedded exercise PDF**  
   - Use the PDF the teacher attached for this run (do not store the PDF in `students/`).  
   - Upload/embed it on the page. Prefer **full width** on the page (`full_width: true` on create when supported).

3. **Collapsible toggles — one per task** on the sheet, in sheet order  
   - **Toggle title (German):** `Aufgabe 1`, `Aufgabe 2`, … — or `Aufgabe NN_k` if the PDF uses that form (`11_1`, `11_2`). Match Becky’s other Programmieren pages when unsure.  
   - Inside, **template only** (German headings, empty space for the student). Do **not** pull from `solution/`.  
   - **`### Aufgabenstellung`** — task text from the **original sheet/PDF** (faithful German; translate only if the sheet was not German).  
   - **`### Schritte`** — blank lines for working notes.  
   - **`### Antwort`** — blank (written tasks); add **`### Tabelle`** or **`### Skizze`** when the sheet expects a table or drawing.  
   - **`### Code hier`** — blank for Programmieren / Java tasks (optional fenced empty `java` block).  
   - Sub-parts **a)**, **b)** from the sheet: repeat under Aufgabenstellung or use `### a)` / `### b)` with the same empty sections underneath.  
   - No sample solutions, no filled truth tables, no completed code.

### What must not go to Notion

- Repo `solution/` code or written walkthroughs  
- Guessed or partial answers when you are unsure of the subject matter  
- Anything that would let someone submit the sheet without doing the work  

If Notion search fails or upload fails, finish the repo work anyway and say so in the reply (what was created, what is missing).

## 6. Reply

Four bullets: folders created, ideas covered, test results (`make test-task … SOLUTION=1`, or “written — no automated tests”), Notion page URL or sync status. Do not commit unless asked.
