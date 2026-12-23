from __future__ import annotations

import argparse
import sys
from pathlib import Path

from ui_principles.inputs import BadInput, plural, read
from ui_principles.pairs import SHAPE, Pair, Result, line, measure, measure_all, need

TEXT = "4.5"
DESCRIPTION = (
    "Compute the WCAG 2.2 contrast ratio of colour pairs. Exit code 0: each pair passes. "
    "1: a pair fails. 2: bad input, such as a colour that the command cannot read."
)


def _parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=DESCRIPTION)
    parser.add_argument("front", nargs="?", help="the colour of the text, icon or edge, in quotes")
    parser.add_argument("ground", nargs="?", help="the colour behind it, in quotes")
    parser.add_argument("--over", help="the solid colour below a see-through ground")
    parser.add_argument("--need", default=TEXT, help="the lowest ratio that passes: 4.5 for text, 3 for large text")
    parser.add_argument("--pairs", help=f"a file, or - for the input, with one pair on each line: {SHAPE}")
    return parser


def _results(args: argparse.Namespace) -> list[Result]:
    wanted = need(args.need)
    if args.pairs and args.front is None:
        text = sys.stdin.read() if args.pairs == "-" else read(Path(args.pairs))
        return measure_all(text, wanted, args.over)
    if args.pairs or args.ground is None:
        raise BadInput("give a front and a ground, or a file with --pairs")
    return [measure(Pair("", args.front, args.ground, wanted, args.over))]


def main(argv: list[str] | None = None) -> int:
    args = _parser().parse_args(argv)
    try:
        results = _results(args)
    except (BadInput, UnicodeDecodeError) as exc:
        print(f"contrast: {exc}", file=sys.stderr)
        return 2
    for result in results:
        print(line(result))
    failed = sum(not result.passed for result in results)
    print(f"contrast: {plural(failed, 'finding')} in {plural(len(results), 'pair')}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
