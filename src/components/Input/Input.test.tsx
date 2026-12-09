import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Input } from './Input';

describe('Input', () => {
  it('associates the label and hint with the field', () => {
    render(<Input label="Amount" hint="Minimum deposit US$10." />);
    const input = screen.getByLabelText('Amount');
    expect(input).toHaveAccessibleDescription('Minimum deposit US$10.');
  });

  it('exposes the error state to assistive tech', () => {
    render(<Input label="Amount" error="Amount is below the US$10 minimum." />);
    const input = screen.getByLabelText('Amount');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('below the US$10 minimum');
  });

  it('accepts typed input', async () => {
    render(<Input label="Amount" />);
    await userEvent.type(screen.getByLabelText('Amount'), '120');
    expect(screen.getByLabelText('Amount')).toHaveValue('120');
  });

  it('has no axe violations in default and error states', async () => {
    const { container } = render(
      <div>
        <Input label="Amount" hint="Minimum deposit US$10." />
        <Input label="Email" type="email" error="Enter a valid email address." />
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
