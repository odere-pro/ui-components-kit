from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path

import pytest

from ui_principles.principles import principles

pytestmark = pytest.mark.req("DP-08")

PLUGIN = Path(__file__).resolve().parents[2]
RUNS = [
    ("skills/design-review/examples/contrast.md", ("--pairs", "tests/fixtures/invite-pairs.txt")),
    ("skills/design-colour/examples/contrast.md", ("--pairs", "tests/fixtures/palette-pairs.txt")),
]
REVIEW = "skills/design-review/examples/review.md"
PALETTE = "skills/design-colour/examples/palette.md"
SHAPES = [
    ("skills/design-screen/references/plan-template.md", "skills/design-screen/examples/plan.md"),
    ("skills/design-agent-ui/references/moments.md", "skills/design-agent-ui/examples/design.md"),
    ("skills/design-review/references/report.md", REVIEW),
]
FINDINGS = 6
LEVELS = ["Blocker", "Major", "Minor"]


def _text(name: str) -> str:
    return (PLUGIN / name).read_text(encoding="utf-8")


def _contrast(args: tuple[str, ...]) -> tuple[int, str]:
    done = subprocess.run(
        [sys.executable, "-m", "ui_principles.contrast", *args],
        cwd=PLUGIN,
        env={**os.environ, "PYTHONPATH": str(PLUGIN / "src")},
        capture_output=True,
        text=True,
        check=False,
        timeout=60,
    )
    return done.returncode, done.stdout.rstrip("\n")


def _findings() -> dict[int, str]:
    parts = re.split(r"^### (\d+)\. ", _text(REVIEW).split("## Keep")[0], flags=re.M)[1:]
    return {int(number): body for number, body in zip(parts[::2], parts[1::2], strict=True)}


@pytest.mark.parametrize(("example", "args"), RUNS)
def test_the_example_holds_the_real_output_of_the_command(example: str, args: tuple[str, ...]) -> None:
    code, out = _contrast(args)
    text = _text(example)
    assert f"```text\n{out}\n```" in text
    assert f"Exit code: {code}." in text


@pytest.mark.parametrize(("template", "example"), SHAPES)
def test_the_example_has_each_heading_of_its_template_in_order(template: str, example: str) -> None:
    block = re.search(r"```markdown\n(.*?)\n```", _text(template), re.S)
    assert block
    fixed = r"^#{2,3} [^<\n]*$"
    wanted = re.findall(fixed, block.group(1), re.M)
    got = [heading for heading in re.findall(fixed, _text(example), re.M) if not re.match(r"### \d", heading)]
    assert wanted
    assert got == [heading for heading in wanted if not re.match(r"### \d", heading)]


def test_the_plan_example_fills_each_state_of_the_template() -> None:
    template, example = (_text(name) for name in SHAPES[0])
    states = re.findall(r"^\| ([^|]+) \| \| \|$", template, re.M)
    assert len(states) == 8
    for state in states:
        assert re.search(rf"^\| {re.escape(state)} \| [^|]+ \| [^|]+ \|$", example, re.M), state


def test_the_review_example_names_real_places_and_puts_the_worst_first() -> None:
    page = _text("tests/fixtures/invite.html")
    found = _findings()
    assert sorted(found) == list(range(1, FINDINGS + 1))
    for body in found.values():
        place = re.search(r"\*\*Place:\*\* `tests/fixtures/invite\.html`, `([^`]+)`", body)
        assert place
        assert page.count(place.group(1)) == 1
    order = [LEVELS.index(found[number].split(":")[0]) for number in sorted(found)]
    assert order == sorted(order)
    counts = ", ".join(f"{order.count(rank)} {level}" for rank, level in enumerate(LEVELS))
    assert f"**Result:** {counts}" in _text(REVIEW)


def test_the_review_example_cites_the_sources_of_the_references() -> None:
    known = {
        p.name: p.source for page in (PLUGIN / "references").glob("*.md") for p in principles("", _text(str(page)))
    }
    for body in _findings().values():
        cite = re.search(r"\*\*Principle:\*\* ([A-Z]{3}-\d{2}), .+ \(\[source\](\(\S+?\))\)", body)
        assert cite
        assert cite.group(2) in known[cite.group(1)]


def test_the_ratios_of_the_review_example_come_from_the_command() -> None:
    _, out = _contrast(RUNS[0][1])
    ratios = re.findall(r"\d+\.\d{2}:1", _text(REVIEW))
    assert len(ratios) == 3
    assert all(f" {ratio}," in out for ratio in ratios)


def test_the_palette_example_uses_the_checked_values_only() -> None:
    code, out = _contrast(RUNS[1][1])
    rows = re.findall(r"^\| `([a-z-]+)` \| `(#\w{6})` \| `(#\w{6})` \|", _text(PALETTE), re.M)
    assert len(rows) == 9
    assert code == 0
    for _, light, dark in rows:
        assert re.search(rf"light .*{light}", out)
        assert re.search(rf"dark .*{dark}", out)


def test_each_skill_starts_on_words_and_not_on_paths() -> None:
    skills = sorted((PLUGIN / "skills").glob("*/SKILL.md"))
    assert [skill.parent.name for skill in skills] == [
        "design-agent-ui",
        "design-colour",
        "design-review",
        "design-screen",
    ]
    for skill in skills:
        head = skill.read_text(encoding="utf-8").split("---")[1]
        assert "Use when" in head
        assert not re.search(r"^paths:", head, re.M)
