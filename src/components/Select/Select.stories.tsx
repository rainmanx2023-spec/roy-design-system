import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  args: {
    label: 'Order type',
    options: [
      { value: 'market', label: 'Market' },
      { value: 'limit', label: 'Limit' },
      { value: 'stop', label: 'Stop' },
      { value: 'trailing', label: 'Trailing stop', disabled: true },
    ],
  },
};
export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = { args: { placeholder: 'Choose an order type', hint: 'Trailing stop needs a Pro account.' } };
export const ErrorState: Story = { args: { placeholder: 'Choose an order type', error: 'Select an order type to continue.' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'market' } };
