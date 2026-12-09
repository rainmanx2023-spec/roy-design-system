import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('renders title, description, body and footer', () => {
    render(<Card title="Account" description="Overview" footer={<span>Updated now</span>}>Balance</Card>);
    expect(screen.getByRole('heading', { name: 'Account' })).toBeInTheDocument();
    expect(screen.getByText('Balance')).toBeInTheDocument();
    expect(screen.getByText('Updated now')).toBeInTheDocument();
  });

  it('has no axe violations', async () => {
    const { container } = render(<Card title="Account" description="Overview">Balance</Card>);
    expect(await axe(container)).toHaveNoViolations();
  });
});
