# Rendering quiz slides

The Staatsrecht images are lossless WebP renders of the lecture PDF
*2026_WiSe_Staatsrecht_Vorlesungsunterlage_Obermöller.pdf* by Prof. Dr. Bernd
Obermöller. Page numbers in `slidePages` are one-based PDF page numbers.
`slideRelated: true` marks references that cover the topic without explicitly
covering every detail of the question.

To generate missing images after changing references, install Poppler
(`pdftoppm`) and Pillow, then run from the repository root.

```bash
python3 hub/quiz/scripts/render-slides.py /path/to/lecture.pdf students/becky/staatsrecht/quizzes
```

The script skips existing images. Remove the corresponding generated images
first if the source PDF changes. Run `make site` to validate references and
build the site.
