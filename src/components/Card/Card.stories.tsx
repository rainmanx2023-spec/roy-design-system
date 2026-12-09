import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';

const meta: Meta<typeof Card> = { title: 'Components/Card', component: Card };
export default meta;
type Story = StoryObj<typeof Card>;

export const PositionSummary: Story = {
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Card
        title="XAUUSD long"
        description="Opened 09:41 · 0.10 lot"
        footer={<><Button variant="secondary" size="sm">Details</Button><Button size="sm">Close</Button></>}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontVariantNumeric: 'tabular-nums', fontSize: 20, fontWeight: 600 }}>+US$128.40</span>
          <Badge tone="success" dot>Open</Badge>
        </div>
      </Card>
    </div>
  ),
};
export const Plain: Story = { args: { title: 'Account', description: 'Balance and margin overview', children: 'Equity US$12,480.22' } };
