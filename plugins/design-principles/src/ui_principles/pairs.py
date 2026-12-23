from __future__ import annotations

from dataclasses import dataclass

from ui_principles.colour import Colour, blend, hex_text, parse, ratio
from ui_principles.inputs import BadInput

LOWEST, HIGHEST = 1.0, 21.0
SHAPE = "<name> | <front> | <ground> | <need> | <over>"


@dataclass(frozen=True)
class Pair:
    name: str
    front: str
    ground: str
    need: float
    over: str | None = None


@dataclass(frozen=True)
class Result:
    pair: Pair
    ratio: float
    front: Colour
    ground: Colour

    @property
    def passed(self) -> bool:
        return self.ratio >= self.pair.need


def need(text: str) -> float:
    try:
        value = float(text)
    except ValueError as exc:
        raise BadInput(f"the needed ratio '{text}' is not a number") from exc
    if not LOWEST < value <= HIGHEST:
        raise BadInput(f"the needed ratio '{text}' is not above {LOWEST:g} and at most {HIGHEST:g}")
    return value


def _ground(pair: Pair) -> Colour:
    ground = parse(pair.ground)
    below = parse(pair.over) if pair.over is not None else None
    if below and not below.solid:
        raise BadInput(f"the colour below the ground, '{pair.over}', must be solid")
    if ground.solid:
        return ground
    if below is None:
        raise BadInput(f"the ground '{pair.ground}' is see-through: give the solid colour below it with --over")
    return blend(ground, below)


def measure(pair: Pair) -> Result:
    ground = _ground(pair)
    front = blend(parse(pair.front), ground)
    return Result(pair, ratio(front, ground), front, ground)


def _pair(row: str, default_need: float, default_over: str | None) -> Pair:
    cells = [cell.strip() for cell in row.split("|")]
    if not 3 <= len(cells) <= 5 or not cells[0]:
        raise BadInput(f"use {SHAPE}, where the last 2 are optional")
    name, front, ground, wanted, over = (*cells, "", "")[:5]
    return Pair(name, front, ground, need(wanted) if wanted else default_need, over or default_over)


def measure_all(text: str, default_need: float, default_over: str | None) -> list[Result]:
    results = []
    for number, row in enumerate(text.splitlines(), start=1):
        if not row.strip():
            continue
        try:
            results.append(measure(_pair(row, default_need, default_over)))
        except BadInput as exc:
            raise BadInput(f"line {number}: {exc}") from exc
    if not results:
        raise BadInput("the file has no pair")
    return results


def _seen(text: str, colour: Colour) -> str:
    return text if parse(text).solid else f"{text} (seen as {hex_text(colour)})"


def line(result: Result) -> str:
    pair = result.pair
    shown = int(result.ratio * 100) / 100
    word = "PASS" if result.passed else "FAIL"
    name = f"{pair.name}: " if pair.name else ""
    colours = f"{_seen(pair.front, result.front)} on {_seen(pair.ground, result.ground)}"
    return f"{word} {shown:.2f}:1, needs {pair.need:.12g}:1: {name}{colours}"
