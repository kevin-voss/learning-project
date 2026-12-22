# Practice exam player

Playable Übungsklausuren for a student. One exam lives in
`students/<student>/<subject>/klausuren/exams/exam-<NN>-<slug>/exam.json`.
The lecture-quiz player in `hub/quiz/` stays for single lecture pages.

The built exam page has Play / Pause, a timer, Klausurmodus, Übungsmodus
and a review. Klausurmodus starts paused, so Play starts the clock.
Answers stay in this browser (`learning-project:exam`).

A later exam is a new `exam-NN-…` folder. `make site` lists every exam
on the student task page.

Question types: `single`, `multi`, `text`, `code`.
