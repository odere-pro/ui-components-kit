from __future__ import annotations

import re
from collections.abc import Iterator
from dataclasses import dataclass

ID = re.compile(r"[A-Z]{3}-[0-9]{2}")
CITE = re.compile(r"(?<![\w-])[A-Z]{3}-[0-9]{2}(?![\w-])")
SOURCE = re.compile(r"\[[^\]\s][^\]]*\]\(https://[^\s)]+\)")
FENCE = re.compile(r"\s*(```|~~~)")
BAR = re.compile(r"(?<!\\)\|")
RULE = re.compile(r"\|[\s:|-]+\|")
HEAD = ("id", "principle", "source")


@dataclass(frozen=True)
class Principle:
    where: str
    line: int
    name: str
    text: str
    source: str

    @property
    def place(self) -> str:
        return f"{self.where}:{self.line}"

    @property
    def has_id(self) -> bool:
        return ID.fullmatch(self.name) is not None

    @property
    def has_source(self) -> bool:
        return SOURCE.search(self.source) is not None


def _cells(row: str) -> list[str]:
    return [cell.strip() for cell in BAR.split(row.strip().removeprefix("|").removesuffix("|"))]


def _open_lines(text: str) -> Iterator[tuple[int, str]]:
    fenced = False
    for number, row in enumerate(text.splitlines(), start=1):
        if FENCE.match(row):
            fenced = not fenced
        elif not fenced:
            yield number, row.strip()


def principles(where: str, text: str) -> list[Principle]:
    found: list[Principle] = []
    inside = head = False
    for number, row in _open_lines(text):
        if not row.startswith("|"):
            inside = head = False
        elif not inside:
            inside, head = True, tuple(cell.lower() for cell in _cells(row)[:3]) == HEAD
        elif head and not RULE.fullmatch(row):
            name, words, source = (*_cells(row), "", "")[:3]
            found.append(Principle(where, number, name, words, source))
    return found


def cites(text: str) -> Iterator[tuple[int, str]]:
    for number, row in enumerate(text.splitlines(), start=1):
        for name in CITE.findall(row):
            yield number, name
