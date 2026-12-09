import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = { title: 'Components/Badge', component: Badge, args: { children: 'Open' } };
export default meta;
type Story = StoryObj<typeof Badge>;

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="accent">Pro</Badge>
      <Badge tone="success" dot>Filled</Badge>
      <Badge tone="warning" dot>Pending</Badge>
      <Badge tone="error" dot>Rejected</Badge>
      <Badge tone="info">Delayed</Badge>
    </div>
  ),
};
export const Success: Story = { args: { tone: 'success', dot: true, children: 'Filled' } };
