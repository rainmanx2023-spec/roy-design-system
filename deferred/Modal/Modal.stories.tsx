import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';

const meta: Meta<typeof Modal> = { title: 'Components/Modal', component: Modal };
export default meta;
type Story = StoryObj<typeof Modal>;

export const ClosePosition: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Close position</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Close XAUUSD long?"
          description="The position closes at the current market price. This cannot be undone."
          footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Keep open</Button><Button variant="danger" onClick={() => setOpen(false)}>Close position</Button></>}
        >
          <p style={{ margin: 0 }}>Floating P/L: <strong>+US$128.40</strong></p>
        </Modal>
      </>
    );
  },
};
