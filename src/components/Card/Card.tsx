import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  /** Makes the whole card a single interactive target via a stretched link/button child. Keep one primary action per card. */
  interactive?: boolean;
  children?: ReactNode;
}

export function Card({ title, description, footer, interactive = false, className, children, ...rest }: CardProps) {
  return (
    <article className={[styles.card, interactive ? styles.interactive : '', className ?? ''].filter(Boolean).join(' ')} {...rest}>
      {(title || description) && (
        <header className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {description && <p className={styles.description}>{description}</p>}
        </header>
      )}
      {children && <div className={styles.body}>{children}</div>}
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </article>
  );
}
