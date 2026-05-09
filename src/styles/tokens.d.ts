export const colors: {
  hex: Record<string, string>;
  brand: Record<string, string>;
  semantic: Record<string, string>;
  intent: Record<string, string>;
  text: Record<string, string>;
  ui: Record<string, string>;
};

export const typography: {
  fonts: Record<string, string>;
  weights: Record<string, number>;
  sizes: Record<string, string>;
  lineHeights: Record<string, number>;
  letterSpacing: Record<string, string>;
};

export const spacing: Record<string, string>;
export const radii: Record<string, string>;
export const shadows: Record<string, string>;
export const transitions: {
  duration: Record<string, string>;
  easing: Record<string, string>;
  property: Record<string, string>;
};

export const tokens: {
  colors: typeof colors;
  typography: typeof typography;
  spacing: typeof spacing;
  radii: typeof radii;
  shadows: typeof shadows;
  transitions: typeof transitions;
};

export default tokens;
