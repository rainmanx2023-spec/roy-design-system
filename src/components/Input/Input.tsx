import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  /** Unit suffix shown inside the field, e.g. "USD". Announced via aria-describedby. */
  suffix?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, suffix, id, className, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={[styles.field, className ?? ''].filter(Boolean).join(' ')}>
      <label className={styles.label} htmlFor={inputId}>{label}</label>
      <div className={[styles.control, error ? styles.hasError : '', disabled ? styles.disabled : ''].filter(Boolean).join(' ')}>
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {suffix && <span className={styles.suffix} aria-hidden="true">{suffix}</span>}
      </div>
      {error ? (
        <p className={styles.error} id={errorId} role="alert">{error}</p>
      ) : hint ? (
        <p className={styles.hint} id={hintId}>{hint}</p>
      ) : null}
    </div>
  );
});
