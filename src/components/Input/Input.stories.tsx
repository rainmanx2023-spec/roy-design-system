import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = { title: 'Components/Input', component: Input, args: { label: 'Amount', placeholder: '0.00' } };
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { suffix: 'USD', inputMode: 'decimal', hint: 'Minimum deposit US$10.' } };
export const ErrorState: Story = { args: { suffix: 'USD', defaultValue: '5', error: 'Amount is below the US$10 minimum.' } };
export const Disabled: Story = { args: { disabled: true, defaultValue: '250.00', suffix: 'USD' } };
export const Email: Story = { args: { label: 'Email', type: 'email', placeholder: 'you@example.com', autoComplete: 'email' } };
