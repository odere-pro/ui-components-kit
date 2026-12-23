from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

import pytest

from devkit_storybook import states
from devkit_storybook.conftest import PREVIEW, Write

pytestmark = pytest.mark.req("SK-07")

CARD = "export function Card({ size = 'm' }: { size?: 's' | 'm' }) {\n  return <b />;\n}\n"
IMPORT = "import { Card } from './Card';\n"
META = IMPORT + "export default { component: Card };\n"


def _run(root: Path, capsys: pytest.CaptureFixture[str]) -> tuple[int, list[str]]:
    code = states.main(["--root", str(root)])
    return code, capsys.readouterr().out.splitlines()


def _rows(site: Write, capsys: pytest.CaptureFixture[str], stories: str, card: str = CARD) -> list[str]:
    _, lines = _run(site({"src/Card.tsx": card, "src/Card.stories.tsx": stories}), capsys)
    return [row.strip() for row in lines]


def test_the_fixture_gives_each_value_with_its_stories(fixtures: Path, capsys: pytest.CaptureFixture[str]) -> None:
    code, lines = _run(fixtures / "react-states", capsys)
    assert code == 1
    assert lines == [
        "component: src/Button.tsx Button",
        "  stories: Default, Danger, SmallDanger, AllSizes",
        '  tone="neutral" (default): Default',
        '  tone="danger": Danger, SmallDanger',
        '  size="small": SmallDanger',
        '  size="medium" (default): Default, Danger',
        '  size="large": not proven',
        "  loading=true: not proven",
        "  loading=false or unset: Default, Danger, SmallDanger",
        "  open: label",
        "  type not read: icon",
        "  other props not read: ButtonHTMLAttributes<HTMLButtonElement>",
        "  story not read: AllSizes (render)",
        "component: src/Notice.tsx Notice",
        "  stories: none",
        '  level="info": none',
        '  level="error": none',
        "  open: text",
        "states: 2 components, 9 values: 5 with a story, 2 not proven, 2 with none",
    ]


@pytest.mark.parametrize(
    "story",
    [
        "export const S = { args: { size: 's' } };",
        "export const S: Story = { args: { size: 's' as const } };",
        "export const S = meta.story({ args: { size: 's' } });",
        "const other = { size: 'm' };\nexport const S = { args: { ...other, size: 's' } };",
    ],
)
def test_a_literal_arg_proves_its_value(site: Write, capsys: pytest.CaptureFixture[str], story: str) -> None:
    rows = _rows(site, capsys, f"{META}{story}\n")
    assert 'size="s": S' in rows
    assert 'size="m" (default): none' in rows


def test_extend_keeps_the_args_of_its_base(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    text = (
        "import preview from '../.storybook/preview';\n"
        + IMPORT
        + "const meta = preview.meta({ component: Card, args: { size: 'm' } });\n"
        + "export const A = meta.story();\n"
        + "export const B = meta.story({ args: { size: 's' } });\n"
        + "export const C = B.extend({ args: { title: 'x' } });\n"
    )
    rows = _rows(site, capsys, text)
    assert 'size="s": B, C' in rows
    assert 'size="m" (default): A' in rows


@pytest.mark.parametrize(
    ("story", "reason"),
    [
        ("export const S = { render: () => <Card size='s' /> };", "render"),
        ("export const S = { ...Base, args: { size: 's' } };", "spread"),
        ("export const S = { component: Other, args: { size: 's' } };", "component"),
        ("export const S = { argTypes: { size: { mapping: { s: 'm' } } }, args: { size: 's' } };", "mapping"),
        ("export const S = { args: { size: 's' } };\nS.args = { size: 'm' };", "changed later"),
        ("export const S = Template.bind({});", "form"),
        ("const S = { args: { size: 's' } };\nexport { S };", "form"),
        ("export function S() {\n  return <Card size='s' />;\n}", "form"),
    ],
)
def test_a_story_that_code_cannot_read_proves_nothing(
    site: Write, capsys: pytest.CaptureFixture[str], story: str, reason: str
) -> None:
    rows = _rows(site, capsys, f"{META}{story}\n")
    assert 'size="s": not proven' in rows
    assert 'size="m" (default): not proven' in rows
    assert f"story not read: S ({reason})" in rows


@pytest.mark.parametrize(
    "args",
    ["{ size }", "{ size: pick() }", "{ size: 's', ...shared }", "shared", "{ ['size']: 's' }", "{ size: undefined }"],
)
def test_an_arg_with_an_unknown_value_proves_nothing(
    site: Write, capsys: pytest.CaptureFixture[str], args: str
) -> None:
    rows = _rows(site, capsys, f"{META}export const S = {{ args: {args} }};\n")
    assert 'size="s": not proven' in rows
    assert 'size="m" (default): not proven' in rows
    assert "story not read: S (args)" in rows


@pytest.mark.parametrize(
    ("meta", "reason"),
    [
        ("{ component: Card, render: () => null }", "render"),
        ("{ component: Card, ...shared }", "spread"),
        ("{ component: Card, excludeStories: ['S'] }", "filter"),
    ],
)
def test_a_meta_that_code_cannot_read_stops_each_story(
    site: Write, capsys: pytest.CaptureFixture[str], meta: str, reason: str
) -> None:
    rows = _rows(site, capsys, f"{IMPORT}export default {meta};\nexport const S = {{ args: {{ size: 's' }} }};\n")
    assert 'size="s": not proven' in rows
    assert f"story not read: S ({reason})" in rows


def test_args_in_the_preview_stop_the_proof_of_a_default(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    preview = PREVIEW.replace("tags:", "args: { size: 's' }, tags:")
    story = f"{META}export const S = {{}};\n"
    _, lines = _run(
        site({"src/Card.tsx": CARD, "src/Card.stories.tsx": story, ".storybook/preview.ts": preview}), capsys
    )
    assert '  size="m" (default): not proven' in lines
    assert "  default not proven: the preview can set args" in lines


def test_a_story_of_a_different_component_is_not_a_proof(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    page = "import { Card } from './Card';\nimport { Page } from './Page';\n"
    text = page + "export default { component: Page };\nexport const S = { args: { size: 's' } };\n"
    rows = _rows(site, capsys, text)
    assert "stories: none" in rows
    assert 'size="s": none' in rows
    assert "imported in: src/Card.stories.tsx" in rows


@pytest.mark.parametrize(
    ("line", "component"),
    [
        ("import { Card as C } from './Card';", "C"),
        ("import { Card } from './index';", "Card"),
    ],
)
def test_the_import_of_the_meta_component_is_followed(
    site: Write, capsys: pytest.CaptureFixture[str], line: str, component: str
) -> None:
    text = f"{line}\nexport default {{ component: {component} }};\nexport const S = {{ args: {{ size: 's' }} }};\n"
    root = site({"src/Card.tsx": CARD, "src/index.ts": "export * from './Card';\n", "src/Card.stories.tsx": text})
    assert '  size="s": S' in _run(root, capsys)[1]


@pytest.mark.parametrize(
    "card",
    [
        "interface P { size?: 's' | 'm' }\nexport const Card: FC<P> = ({ size = 'm' }) => <b />;\n",
        "type P = {\n  size?:\n    | 's'\n    | 'm'\n  onClose(): void\n}\n"
        "export const Card = forwardRef<HTMLElement, P>(({ size = 'm' }, ref) => <b />);\n",
        "type P = { size?: 's' | 'm' };\nexport function Card(props: P) {\n"
        "  const { size = 'm' } = props;\n  return <b />;\n}\n",
        "type P = { size?: 's' | 'm' };\nfunction Card({ size: s = 'm' }: Readonly<P>) {\n  return <b />;\n}\n"
        "export { Card };\n",
    ],
)
def test_each_form_of_a_component_gives_the_same_values(
    site: Write, capsys: pytest.CaptureFixture[str], card: str
) -> None:
    rows = _rows(site, capsys, f"{META}export const S = {{}};\nexport const T = {{ args: {{ size: 's' }} }};\n", card)
    assert 'size="s": T' in rows
    assert 'size="m" (default): S' in rows


@pytest.mark.parametrize(
    "card",
    [
        "export function Card(props: Shared) {\n  return <b />;\n}\n",
        "type P = { a: 'x' } | { b: 'y' };\nexport function Card(props: P) {\n  return <b />;\n}\n",
        "export class Card extends Component<P> {\n  render() {\n    return <b />;\n  }\n}\n",
        "const Inner = (props: P) => <b />;\nexport const Card = memo(Inner);\n",
        "export function Card({ size }) {\n  return <b />;\n}\n",
        "export default () => <b />;\n",
    ],
)
def test_props_that_code_cannot_read_are_named(site: Write, capsys: pytest.CaptureFixture[str], card: str) -> None:
    rows = _rows(site, capsys, f"{META}export const S = {{}};\n", card)
    assert "props not read" in rows
    assert not any(row.startswith("size=") for row in rows)


def test_a_component_with_no_props_is_complete(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    card = "export function Card() {\n  return <b />;\n}\n"
    code, lines = _run(site({"src/Card.tsx": card, "src/Card.stories.tsx": f"{META}export const S = {{}};\n"}), capsys)
    assert code == 0
    assert lines[1:] == [
        "  stories: S",
        "  no props",
        "states: 1 component, 0 values: 0 with a story, 0 not proven, 0 with none",
    ]


@pytest.mark.parametrize(
    ("type_text", "rows"),
    [
        ("boolean", ["size=true: none", "size=false: none"]),
        ("1 | 2", ["size=1: none", "size=2: none"]),
        ("'a' | string", ["open: size"]),
        ("'a' | Tone", ["type not read: size"]),
        ("(e: MouseEvent) => void", ["open: size"]),
        ("(typeof sizes)[number]", ["type not read: size"]),
    ],
)
def test_only_a_closed_type_gives_values(
    site: Write, capsys: pytest.CaptureFixture[str], type_text: str, rows: list[str]
) -> None:
    card = f"type P = {{ size: {type_text} }};\nexport function Card({{ size }}: P) {{\n  return <b />;\n}}\n"
    found = _rows(site, capsys, f"{META}export const S = {{ args: {{ size: 'other' }} }};\n", card)
    assert found[2:-1] == rows


def test_an_astro_component_gives_its_values(fixtures: Path, capsys: pytest.CaptureFixture[str]) -> None:
    code, lines = _run(fixtures / "astro-clean", capsys)
    assert code == 0
    assert lines == [
        "component: src/components/Button.astro Button",
        "  stories: Default, Disabled",
        "  disabled=true: Disabled",
        "  disabled=false (default): Default",
        "  open: label",
        "states: 1 component, 2 values: 2 with a story, 0 not proven, 0 with none",
    ]


def test_a_svelte_component_gives_its_values_and_its_story_file_is_not_read(
    site: Write, capsys: pytest.CaptureFixture[str]
) -> None:
    card = (
        "<script lang='ts'>\n  interface Props { size?: 's' | 'm' }\n"
        "  let { size = 'm' }: Props = $props();\n</script>\n<b />\n"
    )
    story = "<script module>\n  import Card from './Card.svelte';\n</script>\n<Story name='S' args={{ size: 's' }} />\n"
    _, lines = _run(site({"src/Card.svelte": card, "src/Card.stories.svelte": story}), capsys)
    assert lines[1:4] == ["  stories: none", '  size="s": not proven', '  size="m" (default): not proven']
    assert "  imported in: src/Card.stories.svelte" in lines


def test_two_components_of_one_file_have_their_own_stories(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    card = CARD + CARD.replace("Card", "Tile")
    rows = _rows(site, capsys, f"{META}export const S = {{ args: {{ size: 's' }} }};\n", card)
    assert rows.index('size="s": S') < rows.index("component: src/Card.tsx Tile") < rows.index('size="s": none')


def test_two_story_files_of_one_component_have_a_path(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    text = f"{META}export const S = {{ args: {{ size: 's' }} }};\n"
    root = site({"src/Card.tsx": CARD, "src/Card.stories.tsx": text, "src/Card.dark.stories.tsx": text})
    assert '  size="s": src/Card.dark.stories.tsx:S, src/Card.stories.tsx:S' in _run(root, capsys)[1]


def test_a_folder_with_no_storybook_is_a_finding(tmp_path: Path, capsys: pytest.CaptureFixture[str]) -> None:
    assert _run(tmp_path, capsys) == (1, ["states: 0 storybooks"])


def test_a_storybook_with_no_component_prints_only_the_total(site: Write, capsys: pytest.CaptureFixture[str]) -> None:
    total = "states: 0 components, 0 values: 0 with a story, 0 not proven, 0 with none"
    assert _run(site({}), capsys) == (0, [total])


def test_a_path_that_is_not_a_folder_is_bad_input(tmp_path: Path, capsys: pytest.CaptureFixture[str]) -> None:
    assert states.main([str(tmp_path / "gone")]) == 2
    assert capsys.readouterr().err == "states: gone is not a folder\n"


def test_the_command_runs_from_the_plugin_folder_alone(fixtures: Path) -> None:
    env = {**os.environ, "PYTHONPATH": str(Path(states.__file__).parents[1])}
    done = subprocess.run(
        [sys.executable, "-m", "devkit_storybook.states", str(fixtures / "astro-clean")],
        env=env,
        capture_output=True,
        text=True,
        check=False,
        timeout=60,
    )
    assert (done.returncode, done.stderr) == (0, "")
    assert done.stdout.endswith("0 with none\n")
