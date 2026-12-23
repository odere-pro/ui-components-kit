from __future__ import annotations

import argparse
import sys
from collections.abc import Iterator
from pathlib import Path

from ui_principles.inputs import BadInput, plural, read
from ui_principles.principles import Principle, cites, principles

PLUGIN = Path(__file__).resolve().parents[2]
DESCRIPTION = (
    "Check that each principle of the references has an ID and a source, that no ID occurs 2 times, "
    "and that the skills cite known IDs only."
)


def _pages(plugin: Path, pattern: str) -> dict[str, str]:
    return {path.relative_to(plugin).as_posix(): read(path) for path in sorted(plugin.glob(pattern))}


def _row_findings(row: Principle, first: dict[str, str]) -> Iterator[str]:
    if not row.has_id:
        yield f"PR-01 {row.place}: no ID: {row.text}"
        return
    if not row.has_source:
        yield f"PR-02 {row.place}: {row.name} has no source"
    if first.setdefault(row.name, row.place) != row.place:
        yield f"PR-03 {row.place}: {row.name} is also at {first[row.name]}"
    if not row.text:
        yield f"PR-04 {row.place}: {row.name} has no text"


def check(plugin: Path) -> tuple[list[str], int, int]:
    pages = _pages(plugin, "references/*.md")
    if not pages:
        raise BadInput(f"no references/*.md in {plugin.name}")
    rows = {where: principles(where, text) for where, text in pages.items()}
    first: dict[str, str] = {}
    found = [text for each in rows.values() for row in each for text in _row_findings(row, first)]
    found += [f"PR-05 {where}: no table of principles" for where, each in rows.items() if not each]
    for where, text in _pages(plugin, "skills/**/*.md").items():
        found += [
            f"PR-06 {where}:{number}: {name} is in no reference" for number, name in cites(text) if name not in first
        ]
    return found, sum(map(len, rows.values())), len(pages)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=DESCRIPTION)
    parser.add_argument("--root", type=Path, default=PLUGIN, help="the plugin folder")
    args = parser.parse_args(argv)
    try:
        found, count, pages = check(args.root.resolve())
    except BadInput as exc:
        print(f"sources: {exc}", file=sys.stderr)
        return 2
    for text in found:
        print(text)
    print(f"sources: {plural(len(found), 'finding')} in {plural(count, 'principle')} and {plural(pages, 'reference')}")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
