import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders its text label so status is never color-only', () => {
    render(<Badge tone="success" dot>Filled</Badge>);
    expect(screen.getByText('Filled')).toBeInTheDocument();
  });

  it('has no axe violations across tones', async () => {
    const { container } = render(
      <div>
        <Badge tone="neutral">Draft</Badge>
        <Badge tone="success" dot>Filled</Badge>
        <Badge tone="error" dot>Rejected</Badge>
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
