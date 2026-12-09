import type { Meta, StoryObj } from '@storybook/react';
import { lightTokens } from '../tokens/tokens';

const meta: Meta = { title: 'Foundations/Tokens' };
export default meta;
type Story = StoryObj;

const swatch = (name: string, value: string) => (
  <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
    <span style={{ width: 40, height: 24, borderRadius: 6, background: value, border: '1px solid var(--color-border)', flex: 'none' }} />
    <code style={{ fontSize: 13 }}>--{name}</code>
    <span style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>{value}</span>
  </div>
);

export const SemanticColors: Story = {
  render: () => (
    <div>
      <h2 style={{ fontSize: 18 }}>Semantic colors (current mode values resolve through CSS variables)</h2>
      {Object.entries(lightTokens).filter(([k]) => k.startsWith('color-')).map(([k, v]) => swatch(k, v))}
      <p style={{ color: 'var(--color-text-muted)', maxWidth: 560 }}>
        Switch the Theme toolbar to dark: semantic tokens remap to dark primitives, component tokens follow,
        and no component CSS changes. Contrast for every text pair is validated by npm run check:contrast.
      </p>
    </div>
  ),
};
