from __future__ import annotations

import re
from dataclasses import dataclass

from ui_principles.inputs import BadInput

HEX = re.compile(r"#?([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})")
FUNCTION = re.compile(r"rgba?\(([^()]*)\)", re.I)
NUMBER = re.compile(r"([0-9]+(?:\.[0-9]+)?|\.[0-9]+)(%?)")
FORMS = "hex with 3, 4, 6 or 8 digits, rgb() or rgba()"
KNEE = 0.04045


@dataclass(frozen=True)
class Colour:
    red: float
    green: float
    blue: float
    alpha: float = 1.0

    @property
    def solid(self) -> bool:
        return self.alpha == 1.0

    @property
    def channels(self) -> tuple[float, float, float]:
        return self.red, self.green, self.blue


def _hex(digits: str) -> Colour:
    pairs = [d * 2 for d in digits] if len(digits) < 6 else [digits[i : i + 2] for i in range(0, len(digits), 2)]
    return Colour(*(int(pair, 16) / 255 for pair in pairs))


def _number(text: str, top: float) -> float:
    found = NUMBER.fullmatch(text.strip())
    if found is None:
        raise ValueError(text)
    value = float(found.group(1)) / (100 if found.group(2) else top)
    if value > 1:
        raise ValueError(text)
    return value


def _split(inner: str) -> tuple[list[str], str]:
    if "," in inner:
        parts = inner.split(",")
        return parts[:3], ",".join(parts[3:]) if len(parts) > 3 else "1"
    front, slash, alpha = inner.partition("/")
    return front.split(), alpha if slash else "1"


def _function(inner: str) -> Colour:
    channels, alpha = _split(inner)
    if len(channels) != 3 or len({part.strip().endswith("%") for part in channels}) != 1:
        raise ValueError(inner)
    red, green, blue = (_number(part, 255) for part in channels)
    return Colour(red, green, blue, _number(alpha, 1))


def parse(text: str) -> Colour:
    value = text.strip()
    digits, function = HEX.fullmatch(value), FUNCTION.fullmatch(value)
    if digits:
        return _hex(digits.group(1))
    try:
        return _function(function.group(1) if function else "")
    except ValueError as exc:
        raise BadInput(f"cannot read the colour '{text}': use {FORMS}") from exc


def blend(front: Colour, ground: Colour) -> Colour:
    red, green, blue = (
        f * front.alpha + g * (1 - front.alpha) for f, g in zip(front.channels, ground.channels, strict=True)
    )
    return Colour(red, green, blue)


def _linear(channel: float) -> float:
    return channel / 12.92 if channel <= KNEE else float(((channel + 0.055) / 1.055) ** 2.4)


def luminance(colour: Colour) -> float:
    red, green, blue = (_linear(channel) for channel in colour.channels)
    return (2126 * red + 7152 * green + 722 * blue) / 10000


def ratio(one: Colour, two: Colour) -> float:
    dark, light = sorted((luminance(one), luminance(two)))
    return (light + 0.05) / (dark + 0.05)


def hex_text(colour: Colour) -> str:
    return "#" + "".join(f"{round(channel * 255):02x}" for channel in colour.channels)
