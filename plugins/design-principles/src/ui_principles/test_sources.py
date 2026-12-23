from __future__ import annotations

import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

from ui_principles.conftest import Write
from ui_principles.sources import main

PLUGIN = Path(__file__).resolve().parents[2]
HEAD = "# Topic\n\n| ID | Principle | Source | How to check |\n|---|---|---|---|\n"
GOOD = "| ABC-01 | Show the state. | [A page](https://example.com/a) | Look. |\n"
TOPICS = {
    "accessibility",
    "agent-ui",
    "colour",
    "content",
    "hierarchy",
    "motion",
    "type-and-space",
    "usability",
}


def _run(root: Path, capsys: pytest.CaptureFixture[str]) -> tuple[int, list[str], str]:
    code = main(["--root", str(root)])
    streams = capsys.readouterr()
    return code, streams.out.splitlines(), streams.err


@pytest.mark.req("DP-05")
def test_a_principle_with_an_id_and_a_source_passes(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    code, out, _ = _run(write({"references/a.md": HEAD + GOOD}), capsys)
    assert (code, out) == (0, ["sources: 0 findings in 1 principle and 1 reference"])


@pytest.mark.req("DP-05")
@pytest.mark.parametrize(
    ("row", "finding"),
    [
        ("|  | Show it. | [A](https://example.com) | Look. |\n", "PR-01 references/a.md:6: no ID: Show it."),
        ("| K-3 | Show it. | [A](https://example.com) | Look. |\n", "PR-01 references/a.md:6: no ID: Show it."),
        ("| ABC-3 | Show it. | [A](https://example.com) | Look. |\n", "PR-01 references/a.md:6: no ID: Show it."),
        ("| ABC-02 | Show it. |  | Look. |\n", "PR-02 references/a.md:6: ABC-02 has no source"),
        ("| ABC-02 | Show it. | A book | Look. |\n", "PR-02 references/a.md:6: ABC-02 has no source"),
        ("| ABC-02 | Show it. | [A](../notes.md) | Look. |\n", "PR-02 references/a.md:6: ABC-02 has no source"),
        ("| ABC-02 | Show it. | [A](http://example.com) | L. |\n", "PR-02 references/a.md:6: ABC-02 has no source"),
        ("| ABC-02 | Show it. | [](https://example.com) | L. |\n", "PR-02 references/a.md:6: ABC-02 has no source"),
        ("| ABC-02 | Show it. |\n", "PR-02 references/a.md:6: ABC-02 has no source"),
        ("| ABC-02 |  | [A](https://example.com) | Look. |\n", "PR-04 references/a.md:6: ABC-02 has no text"),
        (
            "| ABC-01 | Show it. | [A](https://example.com) | Look. |\n",
            "PR-03 references/a.md:6: ABC-01 is also at references/a.md:5",
        ),
    ],
)
def test_a_faulty_row_is_a_finding(row: str, finding: str, write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    code, out, _ = _run(write({"references/a.md": HEAD + GOOD + row}), capsys)
    assert code == 1
    assert out == [finding, "sources: 1 finding in 2 principles and 1 reference"]


@pytest.mark.req("DP-05")
def test_one_id_in_two_files_is_a_finding(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    code, out, _ = _run(write({"references/a.md": HEAD + GOOD, "references/b.md": HEAD + GOOD}), capsys)
    assert code == 1
    assert out[0] == "PR-03 references/b.md:5: ABC-01 is also at references/a.md:5"


@pytest.mark.req("DP-05")
def test_a_reference_with_no_principle_is_a_finding(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    files = {
        "references/a.md": HEAD + GOOD,
        "references/b.md": "# Topic\n\nText.\n",
        "references/c.md": HEAD,
        "references/d.md": "| ID | Rule | Source |\n|---|---|---|\n" + GOOD,
    }
    code, out, _ = _run(write(files), capsys)
    assert code == 1
    assert [line for line in out if line.startswith("PR-05")] == [
        f"PR-05 references/{name}.md: no table of principles" for name in "bcd"
    ]


@pytest.mark.req("DP-05")
def test_a_table_in_a_code_block_is_not_a_table_of_principles(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    code, out, _ = _run(write({"references/a.md": HEAD + GOOD + "\n```text\n" + HEAD + GOOD + "```\n"}), capsys)
    assert (code, out) == (0, ["sources: 0 findings in 1 principle and 1 reference"])


@pytest.mark.req("DP-05")
def test_a_bar_with_a_backslash_does_not_split_a_cell(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    row = "| ABC-02 | Show `a \\| b`. | [A](https://example.com) | Look. |\n"
    assert _run(write({"references/a.md": HEAD + GOOD + row}), capsys)[0] == 0


@pytest.mark.req("DP-06")
def test_a_skill_that_cites_an_unknown_id_is_a_finding(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    files = {
        "references/a.md": HEAD + GOOD,
        "skills/s/SKILL.md": "# s\n\nUse ABC-01 and ABC-09.\n",
        "skills/s/examples/run.md": "```text\nSee ABC-08.\n```\n",
    }
    code, out, _ = _run(write(files), capsys)
    assert code == 1
    assert out[:2] == [
        "PR-06 skills/s/SKILL.md:3: ABC-09 is in no reference",
        "PR-06 skills/s/examples/run.md:2: ABC-08 is in no reference",
    ]


@pytest.mark.req("DP-05")
@pytest.mark.parametrize("files", [{"README.md": "x"}, {"references/a.txt": "x"}])
def test_a_folder_with_no_reference_is_bad_input(
    files: dict[str, str], write: Write, capsys: pytest.CaptureFixture[str]
) -> None:
    code, out, err = _run(write(files), capsys)
    assert (code, out) == (2, [])
    assert "references" in err


@pytest.mark.req("DP-05")
def test_a_reference_that_is_not_text_is_bad_input(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    root = write({"references/a.md": HEAD + GOOD})
    (root / "references" / "b.md").write_bytes(b"\xff\xfe\x00")
    code, out, err = _run(root, capsys)
    assert (code, out) == (2, [])
    assert "b.md" in err


@pytest.mark.req("DP-07")
def test_the_references_of_the_plugin_pass(capsys: pytest.CaptureFixture[str]) -> None:
    code, out, _ = _run(PLUGIN, capsys)
    assert (code, len(out)) == (0, 1)
    assert {path.stem for path in (PLUGIN / "references").glob("*.md")} == TOPICS


@pytest.mark.req("DP-07")
def test_the_plugin_runs_alone_and_links_to_no_file_outside(tmp_path: Path) -> None:
    alone = tmp_path / "design-principles"
    shutil.copytree(PLUGIN, alone, ignore=shutil.ignore_patterns("__pycache__"))
    done = subprocess.run(
        [sys.executable, "-m", "ui_principles.sources"],
        cwd=tmp_path,
        env={**os.environ, "PYTHONPATH": str(alone / "src")},
        capture_output=True,
        text=True,
        check=False,
        timeout=60,
    )
    assert done.returncode == 0, done.stdout + done.stderr
    links = [
        (page, target)
        for page in alone.rglob("*.md")
        for target in re.findall(r"\]\(([^)#\s]+)\)", page.read_text(encoding="utf-8"))
        if "://" not in target
    ]
    assert links
    assert [link for link in links if not (link[0].parent / link[1]).resolve().is_relative_to(alone.resolve())] == []
    assert [link for link in links if not (link[0].parent / link[1]).exists()] == []
