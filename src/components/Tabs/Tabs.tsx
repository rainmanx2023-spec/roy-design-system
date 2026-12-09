import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  /** Accessible name for the tablist, e.g. "Account sections". */
  label: string;
  defaultTabId?: string;
  onChange?: (id: string) => void;
}

/**
 * Tabs following the WAI-ARIA APG pattern: roving tabindex, Arrow keys move,
 * Home/End jump, activation on focus (automatic activation).
 */
export function Tabs({ items, label, defaultTabId, onChange }: TabsProps) {
  const baseId = useId();
  const firstEnabled = items.find((i) => !i.disabled);
  const [activeId, setActiveId] = useState(defaultTabId ?? firstEnabled?.id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = items.findIndex((i) => i.id === activeId);

  const select = (index: number, focus = true) => {
    const item = items[index];
    if (!item || item.disabled) return;
    setActiveId(item.id);
    onChange?.(item.id);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    if (e.key === 'ArrowRight') { e.preventDefault(); select(enabled[(pos + 1) % enabled.length]!); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); select(enabled[(pos - 1 + enabled.length) % enabled.length]!); }
    else if (e.key === 'Home') { e.preventDefault(); select(enabled[0]!); }
    else if (e.key === 'End') { e.preventDefault(); select(enabled[enabled.length - 1]!); }
  };

  const active = items[activeIndex];
  return (
    <div>
      <div className={styles.tablist} role="tablist" aria-label={label}>
        {items.map((item, i) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className={[styles.tab, selected ? styles.active : ''].filter(Boolean).join(' ')}
              onClick={() => select(i, false)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {active && (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${active.id}`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          tabIndex={0}
          className={styles.panel}
        >
          {active.content}
        </div>
      )}
    </div>
  );
}
