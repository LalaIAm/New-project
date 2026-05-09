const hex = {
  primary: '#4B3F72',
  secondary: '#6D597A',
  accent: '#D4A373',
  background: '#121113',
  foreground: '#F3F0EA',
  muted: '#8E8A97',
  surface: '#1B1A1F',
  border: '#2A2830',
  success: '#7C9A7E',
  warning: '#C28B47',
  error: '#A64D5E'
};

export const colors = {
  hex,
  brand: {
    primary: hex.primary,
    secondary: hex.secondary,
    accent: hex.accent
  },
  semantic: {
    background: hex.background,
    foreground: hex.foreground,
    muted: hex.muted,
    surface: hex.surface,
    border: hex.border,
    success: hex.success,
    warning: hex.warning,
    error: hex.error
  },
  intent: {
    info: hex.secondary,
    positive: hex.success,
    caution: hex.warning,
    destructive: hex.error
  },
  text: {
    primary: hex.foreground,
    secondary: hex.muted,
    inverse: hex.background,
    accent: hex.accent
  },
  ui: {
    canvas: hex.background,
    panel: hex.surface,
    panelElevated: '#211F27',
    glass: 'rgba(27, 26, 31, 0.72)',
    hairline: hex.border,
    focusRing: hex.accent
  }
};

export const typography = {
  fonts: {
    heading: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
    body: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace'
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },
  sizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem'
  },
  lineHeights: {
    tight: 1.1,
    snug: 1.25,
    normal: 1.5,
    relaxed: 1.7
  },
  letterSpacing: {
    normal: '0',
    wide: '0.02em',
    wider: '0.04em'
  }
};

export const spacing = {
  1: '4px',
  2: '8px',
  3: '16px',
  4: '32px',
  5: '64px',
  6: '128px'
};

export const radii = {
  base: '4px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
  pill: '999px',
  circle: '50%'
};

export const shadows = {
  subtle: '0 1px 2px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(243, 240, 234, 0.04)',
  medium: '0 12px 32px rgba(0, 0, 0, 0.34), 0 0 0 1px rgba(243, 240, 234, 0.06)',
  high: '0 24px 72px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(212, 163, 115, 0.12)',
  focus: `0 0 0 3px rgba(212, 163, 115, 0.28)`
};

export const transitions = {
  duration: {
    fast: '120ms',
    base: '180ms',
    slow: '280ms',
    slower: '420ms'
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    entrance: 'cubic-bezier(0.16, 1, 0.3, 1)',
    exit: 'cubic-bezier(0.7, 0, 0.84, 0)'
  },
  property: {
    color: 'color, background-color, border-color, text-decoration-color, fill, stroke',
    transform: 'transform, opacity',
    layout: 'width, height, margin, padding',
    shadow: 'box-shadow, filter'
  }
};

export const tokens = {
  colors,
  typography,
  spacing,
  radii,
  shadows,
  transitions
};

export default tokens;
