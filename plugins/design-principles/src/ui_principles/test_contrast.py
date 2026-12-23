from __future__ import annotations

import io
import os
import subprocess
import sys
from pathlib import Path

import pytest

from ui_principles.conftest import Write
from ui_principles.contrast import main

SRC = Path(__file__).resolve().parents[1]


@pytest.mark.req("DP-03")
@pytest.mark.parametrize(
    ("args", "code", "line"),
    [
        (["#767676", "#fff"], 0, "PASS 4.54:1, needs 4.5:1: #767676 on #fff"),
        (["#777", "#fff"], 1, "FAIL 4.47:1, needs 4.5:1: #777 on #fff"),
        (["#777", "#fff", "--need", "3"], 0, "PASS 4.47:1, needs 3:1: #777 on #fff"),
        (["#000", "#fff", "--need", "21"], 0, "PASS 21.00:1, needs 21:1: #000 on #fff"),
        (["#ff0000", "#fff", "--need", "4"], 1, "FAIL 3.99:1, needs 4:1: #ff0000 on #fff"),
    ],
)
def test_one_pair_gives_a_result_and_never_rounds_up(
    args: list[str], code: int, line: str, capsys: pytest.CaptureFixture[str]
) -> None:
    assert main(args) == code
    out = capsys.readouterr().out.splitlines()
    assert out == [line, f"contrast: {code} finding{'' if code == 1 else 's'} in 1 pair"]


@pytest.mark.req("DP-03")
def test_a_see_through_text_is_measured_as_the_user_sees_it(capsys: pytest.CaptureFixture[str]) -> None:
    assert main(["rgba(0, 0, 0, 0.5)", "#fff"]) == 1
    assert "FAIL 3.97:1, needs 4.5:1: rgba(0, 0, 0, 0.5) (seen as #808080) on #fff" in capsys.readouterr().out


@pytest.mark.req("DP-03")
def test_a_see_through_ground_needs_the_colour_below_it(capsys: pytest.CaptureFixture[str]) -> None:
    assert main(["#fff", "#00000080"]) == 2
    streams = capsys.readouterr()
    assert streams.out == ""
    assert "--over" in streams.err
    assert main(["#fff", "#00000080", "--over", "#fff"]) == 1
    assert "FAIL 4.00:1, needs 4.5:1: #fff on #00000080 (seen as #7f7f7f)" in capsys.readouterr().out
    assert main(["#fff", "#00000080", "--over", "#000"]) == 0
    assert "PASS 21.00:1" in capsys.readouterr().out


@pytest.mark.req("DP-03")
def test_the_colour_below_must_be_solid(capsys: pytest.CaptureFixture[str]) -> None:
    assert main(["#fff", "#00000080", "--over", "#0008"]) == 2
    assert "solid" in capsys.readouterr().err
    assert main(["#000", "#fff", "--over", "#0008"]) == 2


@pytest.mark.req("DP-03")
@pytest.mark.parametrize(
    "args",
    [
        [],
        ["#000"],
        ["white", "#000"],
        ["#000", "var(--paper)"],
        ["#000", "#fff", "--over", "paper"],
        ["#000", "#fff", "--need", "0"],
        ["#000", "#fff", "--need", "0.5"],
        ["#000", "#fff", "--need", "22"],
        ["#000", "#fff", "--need", "nan"],
        ["#000", "#fff", "--need", "AA"],
        ["--pairs", "no-such-file.txt"],
        ["#000", "#fff", "--pairs", "pairs.txt"],
    ],
)
def test_bad_input_exits_2_and_prints_no_result(args: list[str], capsys: pytest.CaptureFixture[str]) -> None:
    try:
        code = main(args)
    except SystemExit as stop:
        code = int(str(stop.code))
    streams = capsys.readouterr()
    assert code == 2
    assert "PASS" not in streams.out
    assert streams.err


@pytest.mark.req("DP-04")
def test_a_file_of_pairs_gives_one_line_for_each_pair(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    root = write(
        {
            "pairs.txt": "body text | #1a1a1a | #ffffff\n\n"
            "hint | #777 | #fff | 4.5\n"
            "field edge | rgb(140 140 140) | #fff | 3\n"
            "veil text | #fff | rgba(0, 0, 0, 0.5) | 4.5 | #000\n"
        }
    )
    assert main(["--pairs", str(root / "pairs.txt")]) == 1
    assert capsys.readouterr().out.splitlines() == [
        "PASS 17.40:1, needs 4.5:1: body text: #1a1a1a on #ffffff",
        "FAIL 4.47:1, needs 4.5:1: hint: #777 on #fff",
        "PASS 3.36:1, needs 3:1: field edge: rgb(140 140 140) on #fff",
        "PASS 21.00:1, needs 4.5:1: veil text: #fff on rgba(0, 0, 0, 0.5) (seen as #000000)",
        "contrast: 1 finding in 4 pairs",
    ]


@pytest.mark.req("DP-04")
def test_need_and_over_are_the_values_of_a_line_that_has_none(write: Write, capsys: pytest.CaptureFixture[str]) -> None:
    root = write({"pairs.txt": "a | #777 | #fff\nb | #777 | #fff | 4.5\nc | #fff | #0000 | | \n"})
    args = ["--pairs", str(root / "pairs.txt"), "--need", "3", "--over", "#000"]
    assert main(args) == 1
    assert [line[:4] for line in capsys.readouterr().out.splitlines()] == ["PASS", "FAIL", "PASS", "cont"]


@pytest.mark.req("DP-04")
@pytest.mark.parametrize(
    ("text", "reason"),
    [
        ("", "no pair"),
        ("\n \n", "no pair"),
        ("a | #000 | #fff\n#000 | #fff\n", "line 2"),
        ("a | #000 | #fff\nb | ink | #fff\n", "line 2"),
        ("a | #000 | #fff | AA\n", "line 1"),
        ("a | #000 | #fff | 4.5 | #fff | more\n", "line 1"),
        (" | #000 | #fff\n", "line 1"),
        ("a | #000 | #0008\n", "line 1"),
    ],
)
def test_one_bad_line_stops_the_whole_file(
    text: str, reason: str, write: Write, capsys: pytest.CaptureFixture[str]
) -> None:
    root = write({"pairs.txt": text})
    assert main(["--pairs", str(root / "pairs.txt")]) == 2
    streams = capsys.readouterr()
    assert streams.out == ""
    assert reason in streams.err


@pytest.mark.req("DP-04")
def test_a_file_that_is_not_text_is_bad_input(tmp_path: Path, capsys: pytest.CaptureFixture[str]) -> None:
    (tmp_path / "pairs.txt").write_bytes(b"\xff\xfe\x00")
    assert main(["--pairs", str(tmp_path / "pairs.txt")]) == 2
    assert "pairs.txt" in capsys.readouterr().err


@pytest.mark.req("DP-03")
@pytest.mark.parametrize(("front", "code"), [("#767676", 0), ("#777", 1), ("ink", 2)])
def test_the_command_gives_the_exit_code(front: str, code: int) -> None:
    done = subprocess.run(
        [sys.executable, "-m", "ui_principles.contrast", front, "#fff"],
        env={**os.environ, "PYTHONPATH": str(SRC)},
        capture_output=True,
        text=True,
        check=False,
        timeout=60,
    )
    assert done.returncode == code


@pytest.mark.req("DP-04")
def test_a_dash_reads_the_pairs_from_the_input(
    monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    monkeypatch.setattr("sys.stdin", io.StringIO("hint | #777 | #fff\n"))
    assert main(["--pairs", "-"]) == 1
    assert "FAIL 4.47:1, needs 4.5:1: hint: #777 on #fff" in capsys.readouterr().out
    monkeypatch.setattr("sys.stdin", io.StringIO(""))
    assert main(["--pairs", "-"]) == 2
