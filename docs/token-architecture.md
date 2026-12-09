# Token architecture — Roy DS

One JSON file is the source of truth for every visual value in this system:
`tokens/tokens.json`. A build script (`scripts/build-tokens.mjs`) resolves it into
CSS custom properties, a typed TypeScript map, and a resolved JSON used by the
contrast checker. Components never hard-code a color, space, or radius; they
consume component-layer variables only. The same names map to Figma variables,
so a value changed in Figma and a value changed in code are the same decision
recorded in one place.

## The three layers

### 1. Primitive — raw values, no meaning

Palettes and scales: `color.neutral.50–950`, `color.brand.*`, status hues,
a 4pt spacing scale (`space.1` = 4px … `space.16` = 64px), radius steps,
type sizes/weights/line-heights, motion durations and easings, shadows.
Primitives answer "what values exist", never "where are they used".
Components must not reference primitives directly.

### 2. Semantic — meaning per color mode

Semantic tokens name a role: `color.bg`, `color.surface`, `color.text`,
`color.textMuted`, `color.borderStrong`, `color.accentBg`, `color.onAccent`,
`color.error`, `color.focusRing`, and so on. Each role is defined twice,
once for light mode and once for dark mode, by pointing at different
primitives. Dark mode is therefore a remapping, not a second design:
`color.text` is neutral-900 on light and neutral-50 on dark, and every
component follows automatically. The build emits light values under `:root`
and dark values under `[data-theme="dark"]`.

### 3. Component — per-component aliases

Component tokens bind a semantic role to one component part:
`button.primaryBg`, `button.primaryFg`, `input.border`, `input.errorBorder`,
`card.bg`, `tabs.indicator`, `focus.ring`. This layer is where a design
decision like "primary buttons use the accent background" lives. Changing
`button.primaryBg` restyles primary buttons everywhere without touching
other accent uses; changing the semantic `color.accentBg` restyles all of
them together. That two-level control is the point of the layering.

## Naming

Paths are dot-separated and read from general to specific:
`{layer}.{group}.{role}[.{state}]`, for example
`component.button.primaryBgHover`. CSS variables are the kebab-case form
without the layer prefix: `--button-primary-bg-hover`,
`--color-text-muted`, `--space-4`. Figma variable names use the same path
with slashes (`button/primaryBgHover`), which keeps design-to-code handoff
a name lookup instead of a translation.

## The pipeline

```
tokens/tokens.json
  └─ scripts/build-tokens.mjs
       ├─ src/tokens/tokens.css          (CSS variables, light + dark)
       ├─ src/tokens/tokens.ts           (typed map + TokenName union)
       └─ src/tokens/tokens.resolved.json (input for the contrast checker)
```

References use `{path.to.token}` syntax and are resolved recursively;
cycles and unknown paths fail the build with the offending path named.
`npm run build` runs the token step first, so stale generated files cannot
ship. The TypeScript `TokenName` union makes a misspelled token a compile
error wherever tokens are used from JS.

## Accessibility is part of the token layer

Contrast is validated where the values live, not eyeballed per screen.
`scripts/check-contrast.mjs` checks 18 foreground/background pairs in both
modes against WCAG 2.2 thresholds: 4.5:1 for text pairs (SC 1.4.3) and
3:1 for UI-component pairs such as the focus ring and input border
(SC 1.4.11). A token change that breaks contrast fails `npm run verify`
with the pair, the measured ratio, and how to fix it. Current state:
36 of 36 pairs pass in light and dark (see evidence log).

Status is never carried by color alone: badges pair a tone with a text
label, errors pair color with an icon-free text message wired through
`aria-describedby`, and the active tab pairs color with weight and an
indicator bar.

## Figma variables mapping

| This system | Figma |
|---|---|
| `primitive.color.*` | Variable collection "Primitives", no modes |
| `semantic.light/dark` | Variable collection "Semantic" with Light/Dark modes |
| `component.*` | Variable collection "Component", aliasing Semantic |
| `space.*`, `radius.*` | Number variables in "Primitives" |

In the 274-component VT Markets system this same three-layer structure ran
in Figma with light/dark modes across 13 languages; this repository is the
code-side mirror of that architecture, rebuilt as evidence with the
pipeline, contrast gate, and tests the Figma file alone cannot show.

## Changing a token (the demo)

1. Edit one primitive, for example `primitive.color.brand.700`.
2. Run `npm run tokens` — CSS, TS types, and the resolved map regenerate.
3. Run `npm run check:contrast` — pairs using that primitive re-validate.
4. Every component using the affected semantic/component tokens updates;
   no component file changes. Evidence screenshots of this propagation are
   in `evidence/` (token-before / token-after).
