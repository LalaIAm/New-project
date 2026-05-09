import React from 'react';

export const typographyClassNames = {
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
  h5: 'text-h5',
  h6: 'text-h6',
  body: 'text-body',
  bodyMuted: 'text-body-muted',
  bodyAccent: 'text-body-accent',
  caption: 'text-caption',
  label: 'text-label',
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  font400: 'font-400',
  font500: 'font-500',
  font600: 'font-600',
  foreground: 'text-foreground',
  muted: 'text-muted',
  accent: 'text-accent',
  lineTight: 'line-tight',
  lineNormal: 'line-normal',
  interactive: 'text-interactive',
  caps: 'text-caps',
  truncate: 'truncate',
  lineClamp2: 'line-clamp-2'
};

export const typographyCSS = `
.text-h1, .text-h2, .text-h3, .text-h4, .text-h5, .text-h6 {
  color: var(--color-foreground, #E8E8E8);
  font-family: var(--font-heading, "Cormorant Garamond", Georgia, serif);
  font-weight: 600;
  letter-spacing: 0.5px;
  line-height: 1.2;
  margin-block: 0 0.75em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

.text-h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
.text-h2 { font-size: clamp(1.75rem, 4vw, 3rem); }
.text-h3 { font-size: clamp(1.5rem, 3.5vw, 2.5rem); }
.text-h4 { font-size: clamp(1.25rem, 3vw, 2rem); }
.text-h5 { font-size: clamp(1.125rem, 2.5vw, 1.75rem); }
.text-h6 { font-size: clamp(1rem, 2vw, 1.5rem); }

.text-body, .text-body-muted, .text-body-accent {
  font-family: var(--font-body, Inter, ui-sans-serif, system-ui, sans-serif);
  font-size: clamp(0.9375rem, 1.5vw, 1rem);
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.6;
  margin-block: 0 1rem;
  overflow-wrap: anywhere;
}

.text-body { color: var(--color-foreground, #E8E8E8); }
.text-body-muted { color: var(--color-muted, #8B8B8B); }
.text-body-accent { color: var(--color-accent, #6366F1); }

.text-caption {
  color: var(--color-muted, #8B8B8B);
  font-family: var(--font-body, Inter, ui-sans-serif, system-ui, sans-serif);
  font-size: clamp(0.75rem, 1vw, 0.875rem);
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.4;
  margin-block: 0 0.5rem;
  overflow-wrap: anywhere;
}

.text-label {
  color: var(--color-foreground, #E8E8E8);
  display: inline-block;
  font-family: var(--font-body, Inter, ui-sans-serif, system-ui, sans-serif);
  font-size: clamp(0.8125rem, 1vw, 0.9375rem);
  font-weight: 500;
  letter-spacing: 0.3px;
  line-height: 1.4;
  margin-block: 0 0.375rem;
}

.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }
.font-400 { font-weight: 400; }
.font-500 { font-weight: 500; }
.font-600 { font-weight: 600; }
.text-foreground { color: var(--color-foreground, #E8E8E8); }
.text-muted { color: var(--color-muted, #8B8B8B); }
.text-accent { color: var(--color-accent, #6366F1); }
.line-tight { line-height: 1.2; }
.line-normal { line-height: 1.6; }
.text-caps { letter-spacing: 0.2em; text-transform: uppercase; }

.text-interactive {
  color: var(--color-accent, #6366F1);
  cursor: pointer;
  text-decoration-thickness: 0.08em;
  text-underline-offset: 0.16em;
  transition: opacity 200ms ease;
}

.text-interactive:hover { opacity: 0.8; }
.text-interactive:focus-visible {
  outline: 2px solid var(--color-accent, #6366F1);
  outline-offset: 2px;
}
.text-interactive:active { opacity: 0.6; }

.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

@media print {
  .text-h1 { font-size: calc(clamp(2rem, 5vw, 3.5rem) * 0.9); }
  .text-h2 { font-size: calc(clamp(1.75rem, 4vw, 3rem) * 0.9); }
  .text-h3 { font-size: calc(clamp(1.5rem, 3.5vw, 2.5rem) * 0.9); }
  .text-h4 { font-size: calc(clamp(1.25rem, 3vw, 2rem) * 0.9); }
  .text-h5 { font-size: calc(clamp(1.125rem, 2.5vw, 1.75rem) * 0.9); }
  .text-h6 { font-size: calc(clamp(1rem, 2vw, 1.5rem) * 0.9); }
}
`;

const joinClassNames = (...classNames) => classNames.filter(Boolean).join(' ');

const createTextComponent = (defaultElement, baseClassName) => {
  const TypographyComponent = React.forwardRef(
    ({ as: Component = defaultElement, className, children, ...props }, ref) =>
      React.createElement(
        Component,
        {
          ...props,
          ref,
          className: joinClassNames(baseClassName, className)
        },
        children
      )
  );

  TypographyComponent.displayName = baseClassName.replace('text-', '').toUpperCase();

  return TypographyComponent;
};

export const H1 = createTextComponent('h1', typographyClassNames.h1);
export const H2 = createTextComponent('h2', typographyClassNames.h2);
export const H3 = createTextComponent('h3', typographyClassNames.h3);
export const H4 = createTextComponent('h4', typographyClassNames.h4);
export const H5 = createTextComponent('h5', typographyClassNames.h5);
export const H6 = createTextComponent('h6', typographyClassNames.h6);

export const Paragraph = React.forwardRef(
  ({ as: Component = 'p', variant = 'default', className, children, ...props }, ref) => {
    const variantClassName =
      variant === 'muted'
        ? typographyClassNames.bodyMuted
        : variant === 'accent'
          ? typographyClassNames.bodyAccent
          : typographyClassNames.body;

    return React.createElement(
      Component,
      {
        ...props,
        ref,
        className: joinClassNames(variantClassName, className)
      },
      children
    );
  }
);
Paragraph.displayName = 'Paragraph';

export const Caption = createTextComponent('span', typographyClassNames.caption);
export const Label = createTextComponent('label', typographyClassNames.label);
