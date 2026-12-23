from __future__ import annotations

from pathlib import Path

import pytest

from devkit_storybook import literals, props, storyargs
from devkit_storybook.jstext import source

pytestmark = pytest.mark.req("SK-07")


@pytest.mark.parametrize(
    ("text", "value"),
    [
        (" 's' ", '"s"'),
        ("`s` as const", '"s"'),
        ("-1.5", "-1.5"),
        ("true", "true"),
        ("`${size}`", None),
        ("'s' + x", None),
        ("!0", None),
        ("undefined", None),
    ],
)
def test_only_a_plain_literal_has_a_value(text: str, value: str | None) -> None:
    assert literals.literal(text) == value


@pytest.mark.parametrize(
    ("text", "values"),
    [
        ("| 's' | 'm'", ['"s"', '"m"']),
        ("Size | 'x'", ['"s"', '"m"', '"x"']),
        ("Loop", None),
        ("'s' | Other", None),
        ("'s'[]", None),
    ],
)
def test_a_union_is_closed_only_when_each_part_is_known(text: str, values: list[str] | None) -> None:
    src = source("a.ts", "type Size = 's' | 'm';\ntype Loop = Loop | 'a';\n")
    assert literals.union(src, text) == values


def test_a_story_file_gives_the_args_that_code_can_prove() -> None:
    text = (
        "const shared = { size: 'l' };\n"
        "/* export const Fake = { args: { size: 'l' } }; */\n"
        "const meta: Meta<typeof Card> = { component: Card, args: { label: \"It's\", size: 'm' } };\n"
        "export default meta;\n"
        "export const A: Story = {\n  args: {\n    // size: 'l'\n    size: 's', // don't\n  },\n"
        "  play: async () => { const args = { size: 'l' }; },\n};\n"
        "export const B = { args: cond ? { size: 'l' } : { size: 's' } };\n"
        'export const C = { args: { "size": "l" } } satisfies Story;\n'
        "export const D = {};\n"
    )
    found = storyargs.read(source("Card.stories.tsx", text))
    assert found.component == "Card"
    assert {story.name: (story.args.values.get("size"), story.args.open) for story in found.stories} == {
        "A": ('"s"', False),
        "B": (None, True),
        "C": ('"l"', False),
        "D": ('"m"', False),
    }


@pytest.mark.parametrize(
    ("text", "found"),
    [
        ("export default { decorators: [(Story, { args }) => args.x] };", False),
        ("export default definePreview({ args: { size: 's' } });", True),
        ("const preview: Preview = { ...shared };\nexport default preview;", True),
        ("", False),
    ],
)
def test_a_preview_that_can_set_args_is_known(text: str, found: bool) -> None:
    assert storyargs.can_set_args(source("preview.ts", text)) is found


def test_each_exported_component_of_a_file_is_a_unit() -> None:
    text = (
        "export const Theme = createContext(null);\n"
        "function Inner() {\n  return <b />;\n}\n"
        "interface TileProps extends Base, Other<'a'> {\n  readonly tone: 'x' | 'y';\n  'aria-busy'?: true;\n}\n"
        "export default function Tile({ tone }: TileProps) {\n  return <Inner />;\n}\n"
        "export function Plain() {\n  return <b />;\n}\n"
    )
    tile, plain = props.units(Path("Tile.tsx"), source("Tile.tsx", text))
    assert (tile.name, tile.default, tile.more) == ("Tile", True, "Base, Other<'a'>")
    assert tile.props == (
        props.Prop("tone", ('"x"', '"y"'), None),
        props.Prop("aria-busy", ("true", "unset"), "unset"),
    )
    assert plain == props.Unit("Plain", read=True)
