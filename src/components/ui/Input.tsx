import type {
  CSSProperties,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes
} from 'react';

import styles from './Input.module.css';
import { cx, type ComponentSize, withTokenVars } from './utils';

type FieldChromeProps = {
  error?: string;
  helperText?: string;
  label?: ReactNode;
  size?: ComponentSize;
};

type TextInputProps = FieldChromeProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>;
type TextareaProps = FieldChromeProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>;
type SelectProps = FieldChromeProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>;

function FieldMessage({ error, helperText }: Pick<FieldChromeProps, 'error' | 'helperText'>) {
  if (!error && !helperText) {
    return null;
  }

  return (
    <span className={cx(styles.message, error && styles.errorMessage)} role={error ? 'alert' : undefined}>
      {error ?? helperText}
    </span>
  );
}

export function TextInput({
  className,
  error,
  helperText,
  label,
  size = 'medium',
  style,
  ...props
}: TextInputProps) {
  return (
    <label className={styles.field} style={withTokenVars(style as CSSProperties)}>
      {label ? <span className={styles.label}>{label}</span> : null}
      <input
        aria-invalid={Boolean(error)}
        className={cx(styles.control, styles[size], error && styles.error, className)}
        {...props}
      />
      <FieldMessage error={error} helperText={helperText} />
    </label>
  );
}

export function Textarea({
  className,
  error,
  helperText,
  label,
  size = 'medium',
  style,
  ...props
}: TextareaProps) {
  return (
    <label className={styles.field} style={withTokenVars(style as CSSProperties)}>
      {label ? <span className={styles.label}>{label}</span> : null}
      <textarea
        aria-invalid={Boolean(error)}
        className={cx(styles.control, styles.textarea, styles[size], error && styles.error, className)}
        {...props}
      />
      <FieldMessage error={error} helperText={helperText} />
    </label>
  );
}

export function Select({
  children,
  className,
  error,
  helperText,
  label,
  size = 'medium',
  style,
  ...props
}: SelectProps) {
  return (
    <label className={styles.field} style={withTokenVars(style as CSSProperties)}>
      {label ? <span className={styles.label}>{label}</span> : null}
      <span className={styles.controlWrap}>
        <select
          aria-invalid={Boolean(error)}
          className={cx(styles.control, styles.select, styles[size], error && styles.error, className)}
          {...props}
        >
          {children}
        </select>
        <span aria-hidden="true" className={styles.selectIcon}>
          v
        </span>
      </span>
      <FieldMessage error={error} helperText={helperText} />
    </label>
  );
}
