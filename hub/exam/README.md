# Practice exam player

One exam lives in
`students/<student>/<subject>/klausuren/exams/exam-<NN>-<slug>/exam.json`.
Its README gets a player when the site is built. The lecture player in
`hub/quiz/` remains available for individual lectures.

## Using the player

In Klausurmodus, Play starts the clock. Pausing hides the task. Time continues
while a running page is closed or reloaded. Returning to the overview pauses
the attempt. At expiry the attempt is submitted. Übungsmodus checks tasks one
at a time. Review offers a focused retry of missed or marked tasks. Starting
over replaces the current draft after confirmation and retains completed
results.

For written or code tasks, enter an answer or confirm that you worked on paper.
Compare with the sample in review. If a rubric is present, select the criteria
you met and finish the self-check. Without a rubric, choose whether the answer
matches. Blank answers receive no points without an explicit paper confirmation.

## Data

An exam has `id`, `title`, `durationMinutes` and `questions`. Optional
metadata includes `subject`, `examDate`, `aids`, `maxPoints` and `passPoints`.
Each question has `id`, `type`, `prompt`, `points` and `explain`.
Types are `single`, `multi`, `text` and `code`. Choice options have
`id`, `text`, `correct` and `why`. Written and code tasks need `sample`.
A question may have a `topic` and a `rubric` of `{ points, text }` criteria.
Rubric points must be positive integers and sum to the question's points.

## Browser storage

Drafts use `learning-project:exam`. Completion history uses
`learning-project:exam:history:v1`. Its value is an object keyed by the
page anchor, such as `exam-becky-mathematical-foundations-exam-01-wise-2026`.
Each value is a newest-first array of up to 30 records per exam.

Each record has `id`, `examId`, `mode` (exam, practice or retry),
`startedAt`, `completedAt` (ISO timestamps), `points`, `maxPoints`,
`missedIds`, `topics` and `pendingIds`. Points exclude pending written
self-checks. Missed IDs and topics exclude pending tasks. A self-check updates
the same completion record. A retry records only the selected tasks.

The browser stores all data locally. Question files and answers are public
site assets. This player is for self-study and does not provide secure exams
or sync between devices.

Run `node --test hub/exam/*.test.mjs` to validate the player helpers and exam
data. Run `make site` to build and check links.
