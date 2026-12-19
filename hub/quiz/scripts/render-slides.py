"""Render referenced quiz slides from a source PDF.

Usage: python3 hub/quiz/scripts/render-slides.py SOURCE.pdf QUIZZES_DIR
Requires Poppler's pdftoppm and Pillow. Page numbers are 1-based PDF pages.
"""

import argparse
import io
import json
import re
import subprocess
from pathlib import Path

from PIL import Image


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("quizzes", type=Path)
    args = parser.parse_args()
    slides = Path(__file__).resolve().parents[1] / "slides"
    references = set()
    for quiz_file in args.quizzes.glob("quiz-*/quiz.json"):
        quiz = json.loads(quiz_file.read_text(encoding="utf-8"))
        source = quiz.get("slideSource")
        if not source or not re.fullmatch(r"[a-z0-9-]+", source):
            continue
        for question in quiz["questions"]:
            for page in question.get("slidePages", []):
                if type(page) is not int or page < 1:
                    raise ValueError(f"Invalid page in {quiz_file}: {page}")
                references.add((source, page))

    for source, page in sorted(references):
        first = (page - 1) // 5 * 5 + 1
        folder = slides / source / f"{first:03d}-{first + 4:03d}"
        output = folder / f"page-{page:03d}.webp"
        if output.exists():
            continue
        folder.mkdir(parents=True, exist_ok=True)
        data = subprocess.run(
            ["pdftoppm", "-f", str(page), "-l", str(page), "-scale-to", "1600", "-png", str(args.pdf)],
            check=True, stdout=subprocess.PIPE,
        ).stdout
        with Image.open(io.BytesIO(data)) as image:
            image.save(output, "WEBP", lossless=True, method=6)
    print(f"Prepared {len(references)} referenced slide images.")


if __name__ == "__main__":
    main()
