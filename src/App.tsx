import { useEffect, useState } from 'react';
import { Badge } from './components/Badge/Badge';
import { Button } from './components/Button/Button';
import { Card } from './components/Card/Card';
import { Input } from './components/Input/Input';
import { Select } from './components/Select/Select';
import { Tabs } from './components/Tabs/Tabs';

export function App() {
  const [dark, setDark] = useState(false);
  const [positionOpen, setPositionOpen] = useState(true);
  const [amount, setAmount] = useState('5');
  const amountError = Number(amount) > 0 && Number(amount) < 10 ? 'Amount is below the US$10 minimum.' : undefined;

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: '32px 20px 64px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 24 }}>Roy DS — component showcase</h1>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            Token-driven React + TypeScript design system. Every color, space and radius on this page comes from one token file.
          </p>
        </div>
        <Button variant="secondary" onClick={() => setDark((d) => !d)} aria-pressed={dark}>
          {dark ? 'Switch to light' : 'Switch to dark'}
        </Button>
      </header>

      <Tabs
        label="Showcase sections"
        items={[
          {
            id: 'trade', label: 'Trade ticket',
            content: (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
                <Card title="New order" description="XAUUSD · Market" footer={<><Button variant="secondary">Cancel</Button><Button>Place order</Button></>}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <Select label="Order type" placeholder="Choose an order type" options={[
                      { value: 'market', label: 'Market' }, { value: 'limit', label: 'Limit' }, { value: 'stop', label: 'Stop' },
                    ]} />
                    <Input label="Amount" suffix="USD" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} error={amountError} hint="Minimum deposit US$10." />
                  </div>
                </Card>
                <Card
                  title="XAUUSD long"
                  description="Opened 09:41 · 0.10 lot"
                  footer={positionOpen
                    ? <><Button variant="secondary" size="sm">Details</Button><Button size="sm" variant="danger" onClick={() => setPositionOpen(false)}>Close position</Button></>
                    : <Button variant="secondary" size="sm" onClick={() => setPositionOpen(true)}>Reopen demo position</Button>}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontVariantNumeric: 'tabular-nums', fontSize: 22, fontWeight: 600 }}>+US$128.40</span>
                    {positionOpen ? <Badge tone="success" dot>Open</Badge> : <Badge tone="neutral" dot>Closed</Badge>}
                  </div>
                  <p style={{ margin: '8px 0 0', color: 'var(--color-text-muted)', fontSize: 13 }}>
                    Entry 2,384.10 · Current 2,397.44{positionOpen ? '' : ' · Closed at market, P/L realized'}
                  </p>
                </Card>
              </div>
            ),
          },
          {
            id: 'states', label: 'States',
            content: (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button><Button loading>Submitting</Button><Button disabled>Disabled</Button>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Badge tone="neutral">Draft</Badge><Badge tone="accent">Pro</Badge><Badge tone="success" dot>Filled</Badge>
                  <Badge tone="warning" dot>Pending</Badge><Badge tone="error" dot>Rejected</Badge><Badge tone="info">Delayed</Badge>
                </div>
                <div style={{ maxWidth: 360 }}>
                  <Input label="Email" type="email" placeholder="you@example.com" error="Enter a valid email address." />
                </div>
              </div>
            ),
          },
        ]}
      />
    </main>
  );
}
