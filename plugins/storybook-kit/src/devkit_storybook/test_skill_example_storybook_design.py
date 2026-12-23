from __future__ import annotations

import os
import re
import subprocess
import sys
from pathlib import Path

import pytest

pytestmark = pytest.mark.req("SK-17")

PLUGIN = Path(__file__).resolve().parents[2]
RUNS = [
    ("skills/storybook-design/examples/facts.md", "devkit_storybook.facts", ("--root", "tests/fixtures/react-states")),
    (
        "skills/storybook-design/examples/states.md",
        "devkit_storybook.states",
        ("--root", "tests/fixtures/react-states"),
    ),
]
TIMEOUT_S = 60


def _run(module: str, args: tuple[str, ...]) -> tuple[int, str]:
    env = {**os.environ, "PYTHONPATH": str(PLUGIN / "src"), "COLUMNS": "100"}
    done = subprocess.run(
        [sys.executable, "-m", module, *args],
        cwd=PLUGIN,
        env=env,
        capture_output=True,
        text=True,
        check=False,
        timeout=TIMEOUT_S,
    )
    return done.returncode, done.stdout.rstrip("\n")


@pytest.mark.parametrize(("example", "module", "args"), RUNS)
def test_the_example_holds_the_real_output_of_the_command(example: str, module: str, args: tuple[str, ...]) -> None:
    code, out = _run(module, args)
    text = (PLUGIN / example).read_text(encoding="utf-8")
    assert f"```text\n{out}\n```" in text
    assert f"Exit code: {code}." in text


PLAN = "skills/storybook-design/examples/story-plan.md"
COLUMNS = ["Component", "Story", "State", "Content", "Check", "Reason"]
OPEN_VALUE = re.compile(r"  (\S+=.*?)(?: \(default\))?: (?:none|not proven)$")


def _tables() -> dict[str, list[list[str]]]:
    out: dict[str, list[list[str]]] = {}
    heading = ""
    for row in (PLUGIN / PLAN).read_text(encoding="utf-8").splitlines():
        if row.startswith("## "):
            heading = row.removeprefix("## ")
        elif row.startswith("|"):
            out.setdefault(heading, []).append([cell.strip() for cell in row.strip("|").split("|")])
    return out


def _states() -> list[str]:
    return _run("devkit_storybook.states", ("--root", "tests/fixtures/react-states"))[1].splitlines()


def test_each_row_of_the_example_plan_is_full_and_has_its_own_state() -> None:
    head, _, *rows = _tables()["Plan"]
    assert head == COLUMNS
    assert rows and all(len(row) == len(COLUMNS) and all(row) for row in rows)
    for column in (1, 2):
        pairs = [(row[0], row[column]) for row in rows]
        assert len(set(pairs)) == len(pairs)


def test_the_example_plan_names_each_value_that_no_story_proves() -> None:
    gaps = " ".join(cell for row in _tables()["Gaps"] for cell in row)
    values = [found.group(1) for row in _states() if (found := OPEN_VALUE.match(row))]
    assert values
    assert [value for value in values if f"`{value}`" not in gaps] == []


def test_the_example_plan_decides_on_each_story_that_exists() -> None:
    named = " ".join(cell for rows in _tables().values() for row in rows for cell in row)
    listed = [row.removeprefix("  stories: ") for row in _states() if row.startswith("  stories: ")]
    stories = [name for row in listed if row != "none" for name in row.split(", ")]
    assert stories
    assert [name for name in stories if f"`{name}`" not in named] == []
