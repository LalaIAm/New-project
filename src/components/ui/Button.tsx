import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

import styles from './Button.module.css';
import { cx, type ComponentSize, withTokenVars } from './utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ComponentSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({
  children,
  className,
  leftIcon,
  rightIcon,
  size = 'medium',
  style,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx(styles.button, styles[variant], styles[size], className)}
      style={withTokenVars(style as CSSProperties)}
      type={type}
      {...props}
    >
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}
