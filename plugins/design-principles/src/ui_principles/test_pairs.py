from __future__ import annotations

import pytest

from ui_principles.inputs import BadInput
from ui_principles.pairs import Pair, line, measure, measure_all, need

pytestmark = pytest.mark.req("DP-02")


def test_a_ratio_that_rounds_to_the_limit_is_still_a_fail() -> None:
    result = measure(Pair("", "#3c78c3", "#fff", 4.5))
    assert 4.499 < result.ratio < 4.5
    assert line(result) == "FAIL 4.49:1, needs 4.5:1: #3c78c3 on #fff"


def test_a_ratio_a_little_above_the_limit_passes() -> None:
    result = measure(Pair("", "#6972b4", "#fff", 4.5))
    assert 4.5 <= result.ratio < 4.501
    assert line(result) == "PASS 4.50:1, needs 4.5:1: #6972b4 on #fff"


def test_a_ratio_equal_to_the_limit_passes() -> None:
    exact = measure(Pair("", "#767676", "#fff", 4.5)).ratio
    assert measure(Pair("", "#767676", "#fff", exact)).passed


@pytest.mark.parametrize("text", ["1", "0", "-3", "21.1", "inf", "nan", "", "AA", "4,5"])
def test_a_needed_ratio_that_proves_nothing_is_bad_input(text: str) -> None:
    with pytest.raises(BadInput):
        need(text)


def test_each_line_keeps_its_own_need() -> None:
    results = measure_all("a | #777 | #fff\nb | #777 | #fff | 3\n", 4.5, None)
    assert [(result.pair.name, result.passed) for result in results] == [("a", False), ("b", True)]
