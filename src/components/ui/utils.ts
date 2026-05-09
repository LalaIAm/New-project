import type { CSSProperties } from 'react';

import { tokens } from '../../styles/tokens';

export type ComponentSize = 'small' | 'medium' | 'large';

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export const tokenVars = {
  '--td-color-primary': tokens.colors.brand.primary,
  '--td-color-secondary': tokens.colors.brand.secondary,
  '--td-color-accent': tokens.colors.brand.accent,
  '--td-color-background': tokens.colors.semantic.background,
  '--td-color-foreground': tokens.colors.semantic.foreground,
  '--td-color-muted': tokens.colors.semantic.muted,
  '--td-color-surface': tokens.colors.semantic.surface,
  '--td-color-border': tokens.colors.semantic.border,
  '--td-color-success': tokens.colors.semantic.success,
  '--td-color-warning': tokens.colors.semantic.warning,
  '--td-color-error': tokens.colors.semantic.error,
  '--td-color-panel-elevated': tokens.colors.ui.panelElevated,
  '--td-color-glass': tokens.colors.ui.glass,
  '--td-font-heading': tokens.typography.fonts.heading,
  '--td-font-body': tokens.typography.fonts.body,
  '--td-radius-base': tokens.radii.base,
  '--td-radius-md': tokens.radii.md,
  '--td-radius-lg': tokens.radii.lg,
  '--td-radius-xl': tokens.radii.xl,
  '--td-shadow-subtle': tokens.shadows.subtle,
  '--td-shadow-medium': tokens.shadows.medium,
  '--td-shadow-high': tokens.shadows.high,
  '--td-shadow-focus': tokens.shadows.focus,
  '--td-transition-fast': tokens.transitions.duration.fast,
  '--td-transition-base': tokens.transitions.duration.base,
  '--td-transition-slow': tokens.transitions.duration.slow,
  '--td-ease-standard': tokens.transitions.easing.standard,
  '--td-ease-entrance': tokens.transitions.easing.entrance
} as CSSProperties;

export function withTokenVars(style?: CSSProperties): CSSProperties {
  return style ? { ...tokenVars, ...style } : tokenVars;
}
