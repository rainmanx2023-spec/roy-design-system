import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button/Button';
import { Badge } from '../components/Badge/Badge';

const meta: Meta = { title: 'Foundations/Token architecture' };
export default meta;
type Story = StoryObj;

const layer = (name: string, desc: string, example: string) => (
  <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', background: 'var(--color-surface)' }}>
    <h3 style={{ margin: '0 0 4px', fontSize: 'var(--font-size-lg)' }}>{name}</h3>
    <p style={{ margin: '0 0 8px', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>{desc}</p>
    <code style={{ fontSize: 'var(--font-size-sm)' }}>{example}</code>
  </div>
);

export const ThreeLayers: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: 720 }}>
      <h2 style={{ margin: 0, fontSize: 'var(--font-size-2xl)' }}>Three token layers, one source file</h2>
      <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
        tokens/tokens.json is the single source. The build resolves references into CSS variables,
        a typed TypeScript map, and the contrast checker input. Full write-up: docs/token-architecture.md.
      </p>
      {layer('1 · Primitive', 'Raw values with no meaning: palettes, 4pt spacing, radius, type, motion. Components never reference primitives directly.', 'primitive.color.brand.700 = #0F766E')}
      {layer('2 · Semantic', 'Roles per color mode: color.text, color.accentBg, color.focusRing. Dark mode is a remapping of roles to different primitives, not a second design.', 'semantic.dark.color.text → {primitive.color.neutral.50}')}
      {layer('3 · Component', 'Per-component aliases: button.primaryBg, input.errorBorder, tabs.indicator. Change one component decision here, or change the semantic role to move everything together.', 'component.button.primaryBg → {semantic.color.accentBg}')}
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
        <Button>Primary button</Button>
        <Badge tone="success" dot>Contrast gate: 36/36 pairs pass</Badge>
      </div>
      <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
        Switch the Theme toolbar to dark: semantic tokens remap, component tokens follow, zero component CSS changes.
        A token edit that breaks WCAG contrast fails npm run verify before it can ship.
      </p>
    </div>
  ),
};
