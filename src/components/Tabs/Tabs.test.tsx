import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { Tabs } from './Tabs';

const items = [
  { id: 'positions', label: 'Positions', content: <p>Positions panel</p> },
  { id: 'orders', label: 'Orders', content: <p>Orders panel</p> },
  { id: 'history', label: 'History', content: <p>History panel</p>, disabled: true },
];

describe('Tabs', () => {
  it('shows the first panel by default with correct ARIA wiring', () => {
    render(<Tabs label="Account" items={items} />);
    expect(screen.getByRole('tab', { name: 'Positions' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Positions panel');
  });

  it('moves selection with Arrow keys and skips disabled tabs', async () => {
    const onChange = vi.fn();
    render(<Tabs label="Account" items={items} onChange={onChange} />);
    screen.getByRole('tab', { name: 'Positions' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Orders' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Orders panel');
    await userEvent.keyboard('{ArrowRight}'); // History is disabled -> wraps to Positions
    expect(screen.getByRole('tab', { name: 'Positions' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{End}'); // last enabled = Orders
    expect(screen.getByRole('tab', { name: 'Orders' })).toHaveAttribute('aria-selected', 'true');
    expect(onChange).toHaveBeenCalledWith('orders');
  });

  it('uses roving tabindex so only the active tab is tabbable', () => {
    render(<Tabs label="Account" items={items} />);
    expect(screen.getByRole('tab', { name: 'Positions' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('tab', { name: 'Orders' })).toHaveAttribute('tabindex', '-1');
  });

  it('has no axe violations', async () => {
    const { container } = render(<Tabs label="Account" items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
