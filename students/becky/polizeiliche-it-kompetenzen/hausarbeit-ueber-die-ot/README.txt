DIE ZUKUNFT DER OPERATIVTECHNIK — DER POLIZEI NIEDERSACHSEN
Latest version — complete package (offline)

QUICK START (recommended)
Open praesentation.html in a browser (double-click is fine).
22 slides, fonts + images embedded — works fully offline / file://.

MULTI-FILE VERSION
Open index.html (same folder). Loads slides/ via a local viewer.
Needs the folder intact: css/, slides/, assets/.

CONTROLS
← → / Space / PageUp·PageDown / ↑ ↓
Home / End · click left/right half of the slide
G = overview · F = fullscreen · Esc closes overview
Touch swipe · mouse wheel

TRANSITIONS
Short crossfade only (no wipe / blur / red sweep).

EDITING
css/global.css              design system + slide styles
slides/slide_01.html ...    individual slides (link ../css/global.css)
assets/fonts/               Oswald, Inter, IBM Plex Mono (woff2)
assets/img/                 cover.jpg, police.jpg, alley.jpg
src/                        source parts + portable build script

REBUILD THE SINGLE FILE
python3 src/build.py
Syncs the slide templates in src/deck_01..04.html from slides/,
then inlines assets/ and writes praesentation.html.

NOTE
The two quotes on slide 18 (Interview) are placeholders. Replace them with the
real quotes from your OT interview before presenting.
