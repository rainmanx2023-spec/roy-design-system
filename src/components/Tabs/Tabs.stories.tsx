import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = { title: 'Components/Tabs', component: Tabs };
export default meta;
type Story = StoryObj<typeof Tabs>;

export const AccountSections: Story = {
  render: () => (
    <Tabs
      label="Account sections"
      items={[
        { id: 'positions', label: 'Positions', content: <p>Two open positions. XAUUSD long is up US$128.40.</p> },
        { id: 'orders', label: 'Orders', content: <p>One pending limit order at 2,410.00.</p> },
        { id: 'history', label: 'History', content: <p>Last closed trade: EURUSD short, +US$42.10.</p> },
        { id: 'alerts', label: 'Alerts', content: <p>Alerts are off for this account.</p>, disabled: true },
      ]}
    />
  ),
};
