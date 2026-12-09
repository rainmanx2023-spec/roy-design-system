# Roy DS — token-driven React + TypeScript design system (evidence build)

A design-system implementation built as verifiable evidence for design-engineer
roles: design tokens as the single source of truth, six production-pattern
components in React + TypeScript, Storybook documentation, and accessibility
checks wired into the test suite so regressions fail the build.

**Live evidence in this repo:** `npm run verify` runs the token pipeline, the
WCAG contrast gate, strict TypeScript, 19 component tests (including axe
accessibility checks and keyboard interaction tests), and the production
build. Build logs and screenshots from the verification run are in
`evidence/`.

## Who built this, and how (read this first)

I am Roy Xiong, a product designer with about ten years of experience since
2016, focused on fintech interfaces and design systems in Figma. At VT Markets
I solo-built and shipped a 274-component design system; at Moneta Markets I
owned trading screens, order flows, and account management end to end and
handed off component specifications to an engineering team.

This repository is the code-side mirror of that Figma work, built by me with
AI pair-programming: I directed the architecture, component APIs, token
structure, and accessibility requirements, reviewed every file, and verified
the rendered result and test output. It demonstrates designer-led front-end
implementation. It does not claim professional software-engineering
employment, back-end development, or production engineering ownership, and
nothing in this repo should be read that way. My portfolio websites are
built the same way and published on GitHub Pages.

## What is inside

| Piece | Where | What it proves |
|---|---|---|
| Token pipeline | `tokens/tokens.json` → `scripts/build-tokens.mjs` | 144 tokens in three layers (primitive → semantic → component), light/dark modes, CSS variables + typed TS map generated from one source |
| Contrast gate | `scripts/check-contrast.mjs` | 36 WCAG 2.2 foreground/background pairs validated in both modes; a failing token change fails the build |
| Token guard | end of `scripts/build-tokens.mjs` | Every `var(--…)` referenced in source must resolve to a defined token; name drift fails the build |
| Components | `src/components/` | Button, Input, Select, Card, Badge, Tabs — typed props, variants, hover/focus/disabled/loading/error states, dark mode |
| Tests | `*.test.tsx` per component | 19 tests: rendering, interaction, keyboard patterns (Tabs roving tabindex, button activation), focus visibility contract, axe scans with zero violations |
| Docs | Storybook + `docs/token-architecture.md` | Per-component stories with controls and an a11y panel; token architecture write-up including the Figma variables mapping |
| Showcase | `src/App.tsx` | A trade-ticket page composing all six components, with a light/dark toggle |

## Design decisions

- **Tokens before components.** Every visual value flows primitive →
  semantic → component. Components reference component tokens only, so a
  brand change is one primitive edit and a component-level decision (for
  example, primary button background) is one component-token edit. Dark
  mode is a semantic remapping, not a second set of component styles.
- **Accessibility is a build gate, not a review hope.** Contrast is checked
  where values live (the token layer), axe runs in every component test,
  and keyboard behavior follows the WAI-ARIA APG patterns (Tabs uses
  roving tabindex with Arrow/Home/End; form fields wire labels, hints, and
  errors through `aria-describedby` and `aria-invalid`). Status is never
  carried by color alone: badges pair tone with text, errors pair color
  with a message.
- **Native elements first.** Select is a styled native `<select>`, buttons
  are real `<button>`s. Native semantics beat re-implemented ARIA for
  reliability, and the styling layer stays thin.
- **Strict TypeScript as a design tool.** `strict` plus
  `exactOptionalPropertyTypes` and `noUncheckedIndexedAccess` make
  component APIs honest: an error prop accepts `string | undefined`
  explicitly, and the generated `TokenName` union turns token typos into
  compile errors.
- **Fintech-shaped examples.** Stories and the showcase use trading UI
  (order tickets, position cards, tabular numerals) because that is the
  domain this system pattern comes from: dense data, status-heavy states,
  light and dark modes.

## Install

This is a source repository, not an npm package yet (package publishing is
on the roadmap below). Clone it and install dependencies:

```bash
git clone https://github.com/rainmanx2023-spec/roy-design-system.git
cd roy-design-system
npm install
```

Requirements: Node.js with npm (the build uses Vite 6, TypeScript 5.8, and
React 19). `npm run verify` runs the full gate: token build, WCAG contrast
check, strict typecheck, the 19-test suite, and the production build.

## Usage

Import the token stylesheet once at your app entry, then import components
from `src/index.ts`. Dark mode is switched by setting
`data-theme="dark"` on the `<html>` element; the semantic token layer
remaps, component styles do not change.

```tsx
import './src/global.css'; // pulls in the generated token variables
import { Button, Input, Tabs } from './src/index';

export function OrderForm() {
  return (
    <form>
      <Input
        label="Amount"
        suffix="USD"
        inputMode="decimal"
        error="Amount is below the US$10 minimum."
      />
      <Button variant="primary" size="md" type="submit">
        Place order
      </Button>
      <Button variant="secondary" loading>
        Processing
      </Button>
    </form>
  );
}

export function Sections() {
  return (
    <Tabs
      label="Account sections"
      items={[
        { id: 'trade', label: 'Trade ticket', content: <p>…</p> },
        { id: 'states', label: 'States', content: <p>…</p> },
      ]}
    />
  );
}
```

Component notes:

- `Button` — variants `primary | secondary | ghost | danger`, sizes
  `sm | md | lg`; `loading` shows a spinner, sets `aria-busy`, and blocks
  activation. All native `<button>` attributes pass through.
- `Input` — `label` is required; `hint` and `error` are wired through
  `aria-describedby`, `error` also sets `aria-invalid` and renders with
  `role="alert"`. `suffix` shows a unit inside the field.
- `Select` — a styled native `<select>` with the same label/hint/error
  wiring as `Input`; options come from a typed `SelectOption[]`.
- `Card`, `Badge`, `Tabs` — see the Storybook stories in
  `src/components/*/*.stories.tsx` for every variant and state. `Tabs`
  follows the WAI-ARIA APG pattern (roving tabindex, Arrow/Home/End keys).

To change a visual value, edit `tokens/tokens.json` and run
`npm run tokens`; the CSS variables and the typed `TokenName` map in
`src/tokens/` are regenerated, and `npm run check:contrast` re-validates
every checked pair.

## Run it

```bash
npm install
npm run verify          # tokens + contrast + typecheck + tests + build
npm run dev             # showcase app
npm run storybook       # component docs with a11y panel
npm run build-storybook # static docs
npm run screenshots     # evidence screenshots (needs dist + storybook-static)
```

## Scope and roadmap

This is a deliberately scoped evidence build (week 1 of a skill-evidence
sprint), not a finished library. What is here is complete and tested; what
is not here is listed, not hidden:

- **Now (this repo):** token pipeline + contrast gate, 6 core components,
  Storybook, a11y CI tests, showcase app.
- **Next (post-offer full library):** Modal/Dialog (a draft exists in
  `deferred/` with its own re-verification notes), Toast, Table, Checkbox,
  Radio, Switch, Tooltip, Pagination, DatePicker — target 20–30 components
  mirroring the full Figma system.
- **Then:** visual regression tests (Playwright snapshots in CI), package
  publishing (ESM + types), Figma Variables sync automation, and a public
  case-study page walking through the token architecture decisions.

## Verification record

See `evidence/` for the run that produced this state: token + contrast log,
typecheck log, test log (19 passed), build log, Storybook build log, and
screenshots (showcase light/dark, closed-position state, states tab,
Storybook Button and Tokens pages). Numbers in this README come from those
logs, not from memory.
