from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pytest

pytestmark = pytest.mark.req("MP-01")

ROOT = Path(__file__).resolve().parents[1]


def _json(path: Path) -> dict[str, Any]:
    loaded: dict[str, Any] = json.loads(path.read_text(encoding="utf-8"))
    return loaded


ENTRIES = _json(ROOT / ".claude-plugin" / "marketplace.json")["plugins"]


def test_the_list_names_each_plugin_folder_once() -> None:
    folders = sorted(path.parent.parent.name for path in (ROOT / "plugins").glob("*/.claude-plugin/plugin.json"))
    assert folders == sorted(entry["name"] for entry in ENTRIES)
    assert len(folders) >= 3


@pytest.mark.parametrize("entry", ENTRIES, ids=lambda entry: entry["name"])
def test_the_list_and_the_manifest_agree(entry: dict[str, str]) -> None:
    manifest = _json(ROOT / "plugins" / entry["name"] / ".claude-plugin" / "plugin.json")
    assert entry["source"] == f"./plugins/{entry['name']}"
    for key in ("name", "version", "description"):
        assert entry[key] == manifest[key]
    assert manifest["license"] == "MIT"


@pytest.mark.parametrize("entry", ENTRIES, ids=lambda entry: entry["name"])
def test_the_changelog_names_the_version(entry: dict[str, str]) -> None:
    text = (ROOT / "plugins" / "CHANGELOG.md").read_text(encoding="utf-8")
    assert f"### {entry['name']} {entry['version']}" in text
