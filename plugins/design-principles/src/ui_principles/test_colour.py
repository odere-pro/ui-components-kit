from __future__ import annotations

import pytest

from ui_principles.colour import Colour, blend, hex_text, parse, ratio
from ui_principles.inputs import BadInput

RED = Colour(1.0, 0.0, 0.0)
WHITE = Colour(1.0, 1.0, 1.0)
BLACK = Colour(0.0, 0.0, 0.0)


@pytest.mark.req("DP-01")
@pytest.mark.parametrize(
    "text",
    [
        "#f00",
        "#F00",
        "f00",
        "#f00f",
        "#ff0000",
        "#ff0000ff",
        " #ff0000 ",
        "rgb(255, 0, 0)",
        "rgb(255 0 0)",
        "RGB(255,0,0)",
        "rgba(255, 0, 0, 1)",
        "rgb(255 0 0 / 1)",
        "rgb(100% 0% 0% / 100%)",
    ],
)
def test_each_form_of_red_reads_as_red(text: str) -> None:
    assert parse(text) == RED


@pytest.mark.req("DP-01")
@pytest.mark.parametrize(
    ("text", "alpha"),
    [
        ("#ff000080", 128 / 255),
        ("#f008", 136 / 255),
        ("rgba(255, 0, 0, 0.5)", 0.5),
        ("rgba(255, 0, 0, .5)", 0.5),
        ("rgb(255 0 0 / 50%)", 0.5),
        ("rgba(255 0 0 / 0)", 0.0),
    ],
)
def test_the_alpha_of_a_colour_is_kept(text: str, alpha: float) -> None:
    assert parse(text) == Colour(1.0, 0.0, 0.0, alpha)


@pytest.mark.req("DP-01")
@pytest.mark.parametrize(
    "text",
    [
        "",
        "#",
        "#ff",
        "#fffff",
        "#fffffff",
        "#fffffffff",
        "#ggg",
        "red",
        "transparent",
        "currentColor",
        "var(--ink)",
        "hsl(0 100% 50%)",
        "oklch(0.6 0.2 30)",
        "rgb()",
        "rgb(1, 2)",
        "rgb(1, 2, 3, 4, 5)",
        "rgb(1, 2 3)",
        "rgb(1 2 3 0.5)",
        "rgb(1, 2, 3 / 0.5)",
        "rgb(1 2 3 / )",
        "rgb(256, 0, 0)",
        "rgb(-1, 0, 0)",
        "rgb(101% 0% 0%)",
        "rgb(100% 0 0)",
        "rgba(0, 0, 0, 1.5)",
        "rgba(0, 0, 0, 150%)",
        "rgb(nan, 0, 0)",
        "rgb(1e2, 0, 0)",
        "rgb(1, 2, 3",
        "#fff #000",
        "#٣٣٣",
    ],
)
def test_a_text_that_is_not_a_known_colour_is_bad_input(text: str) -> None:
    with pytest.raises(BadInput):
        parse(text)


@pytest.mark.req("DP-02")
@pytest.mark.parametrize(
    ("front", "ground", "expected"),
    [
        ("#000", "#fff", 21.0),
        ("#fff", "#fff", 1.0),
        ("#767676", "#fff", 4.5422),
        ("#777", "#fff", 4.4781),
        ("#0000ff", "#fff", 8.5925),
        ("#ff0000", "#fff", 3.9985),
        ("#00ff00", "#fff", 1.3722),
        ("#010101", "#000", 1.0061),
    ],
)
def test_the_ratio_follows_the_formula_of_wcag(front: str, ground: str, expected: float) -> None:
    assert ratio(parse(front), parse(ground)) == pytest.approx(expected, abs=0.0001)
    assert ratio(parse(ground), parse(front)) == ratio(parse(front), parse(ground))


@pytest.mark.req("DP-02")
def test_a_see_through_colour_is_mixed_with_its_ground() -> None:
    assert blend(Colour(0.0, 0.0, 0.0, 0.5), WHITE) == Colour(0.5, 0.5, 0.5)
    assert blend(Colour(0.0, 0.0, 0.0, 0.25), WHITE) == Colour(0.75, 0.75, 0.75)
    assert blend(Colour(1.0, 1.0, 1.0, 0.0), BLACK) == BLACK
    assert blend(RED, WHITE) == RED


@pytest.mark.req("DP-02")
def test_the_hex_text_of_a_colour_can_be_read_again() -> None:
    assert hex_text(Colour(0.5, 0.0, 1.0)) == "#8000ff"
    assert parse(hex_text(RED)) == RED
