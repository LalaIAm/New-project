import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

import styles from './Card.module.css';
import { cx, type ComponentSize, withTokenVars } from './utils';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'section';
  interactive?: boolean;
  size?: ComponentSize;
}

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  aspect?: 'artwork' | 'wide' | 'auto';
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  size?: ComponentSize;
}

export function Card({
  as: Component = 'article',
  children,
  className,
  interactive = false,
  size = 'medium',
  style,
  ...props
}: CardProps) {
  return (
    <Component
      className={cx(styles.card, styles[size], interactive && styles.interactive, className)}
      style={withTokenVars(style as CSSProperties)}
      {...props}
    >
      {children}
    </Component>
  );
}

export function CardMedia({ aspect = 'artwork', children, className, ...props }: CardMediaProps) {
  return (
    <div
      className={cx(
        styles.media,
        aspect === 'artwork' && styles.mediaArtwork,
        aspect === 'wide' && styles.mediaWide,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({
  children,
  className,
  size = 'medium',
  ...props
}: CardContentProps) {
  return (
    <div className={cx(styles.content, styles[`content${capitalize(size)}`], className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cx(styles.title, className)} {...props}>
      {children as ReactNode}
    </h3>
  );
}

export function CardDescription({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cx(styles.description, className)} {...props}>
      {children as ReactNode}
    </p>
  );
}

export function CardFooter({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cx(styles.footer, className)} {...props}>
      {children}
    </div>
  );
}

function capitalize(value: ComponentSize) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}
