import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { describe, expect, it, vi } from 'vitest';
import { Modal } from './Modal';

function Harness({ onClose }: { onClose: () => void }) {
  return (
    <Modal
      open
      onClose={onClose}
      title="Close position?"
      description="This cannot be undone."
      footer={<><button type="button">Keep open</button><button type="button">Close</button></>}
    >
      <p>Floating P/L +US$128.40</p>
    </Modal>
  );
}

describe('Modal', () => {
  it('renders an aria-modal dialog labelled by its title', () => {
    render(<Harness onClose={vi.fn()} />);
    const dialog = screen.getByRole('dialog', { name: 'Close position?' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAccessibleDescription('This cannot be undone.');
  });

  it('moves focus into the dialog on open', () => {
    render(<Harness onClose={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus();
  });

  it('closes on Escape', async () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('traps Tab focus inside the dialog', async () => {
    render(<Harness onClose={vi.fn()} />);
    const closeBtn = screen.getByRole('button', { name: 'Close dialog' });
    const lastBtn = screen.getByRole('button', { name: 'Close' });
    lastBtn.focus();
    await userEvent.tab();
    expect(closeBtn).toHaveFocus();
    await userEvent.tab({ shift: true });
    expect(lastBtn).toHaveFocus();
  });

  it('returns focus to the trigger on close', async () => {
    const { rerender } = render(
      <div>
        <button type="button">Open</button>
        <Modal open={false} onClose={vi.fn()} title="T" />
      </div>,
    );
    screen.getByRole('button', { name: 'Open' }).focus();
    rerender(
      <div>
        <button type="button">Open</button>
        <Modal open onClose={vi.fn()} title="T" />
      </div>,
    );
    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus();
    rerender(
      <div>
        <button type="button">Open</button>
        <Modal open={false} onClose={vi.fn()} title="T" />
      </div>,
    );
    expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus();
  });

  it('has no axe violations while open', async () => {
    render(<Harness onClose={vi.fn()} />);
    expect(await axe(document.body)).toHaveNoViolations();
  });
});
