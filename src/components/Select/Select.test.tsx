import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Select } from './Select';

const options = [
  { value: 'market', label: 'Market' },
  { value: 'limit', label: 'Limit' },
];

describe('Select', () => {
  it('lets the user pick an option', async () => {
    render(<Select label="Order type" options={options} placeholder="Choose" />);
    await userEvent.selectOptions(screen.getByLabelText('Order type'), 'limit');
    expect(screen.getByLabelText('Order type')).toHaveValue('limit');
  });

  it('exposes the error state', () => {
    render(<Select label="Order type" options={options} error="Select an order type to continue." />);
    expect(screen.getByLabelText('Order type')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Select label="Order type" options={options} placeholder="Choose" hint="Market executes immediately." />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
