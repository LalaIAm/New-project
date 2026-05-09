import type { ComponentPropsWithoutRef, ElementType, ReactElement, ReactNode, Ref } from 'react';

type TypographyProps<TElement extends ElementType> = {
  as?: TElement;
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<TElement>, 'as' | 'children' | 'className'>;

type TypographyComponent<TDefaultElement extends ElementType> = <
  TElement extends ElementType = TDefaultElement
>(
  props: TypographyProps<TElement> & { ref?: Ref<Element> }
) => ReactElement | null;

export declare const typographyClassNames: {
  h1: 'text-h1';
  h2: 'text-h2';
  h3: 'text-h3';
  h4: 'text-h4';
  h5: 'text-h5';
  h6: 'text-h6';
  body: 'text-body';
  bodyMuted: 'text-body-muted';
  bodyAccent: 'text-body-accent';
  caption: 'text-caption';
  label: 'text-label';
  left: 'text-left';
  center: 'text-center';
  right: 'text-right';
  font400: 'font-400';
  font500: 'font-500';
  font600: 'font-600';
  foreground: 'text-foreground';
  muted: 'text-muted';
  accent: 'text-accent';
  lineTight: 'line-tight';
  lineNormal: 'line-normal';
  interactive: 'text-interactive';
  caps: 'text-caps';
  truncate: 'truncate';
  lineClamp2: 'line-clamp-2';
};

export declare const typographyCSS: string;
export declare const H1: TypographyComponent<'h1'>;
export declare const H2: TypographyComponent<'h2'>;
export declare const H3: TypographyComponent<'h3'>;
export declare const H4: TypographyComponent<'h4'>;
export declare const H5: TypographyComponent<'h5'>;
export declare const H6: TypographyComponent<'h6'>;
export declare const Paragraph: <TElement extends ElementType = 'p'>(
  props: TypographyProps<TElement> & {
    ref?: Ref<Element>;
    variant?: 'default' | 'muted' | 'accent';
  }
) => ReactElement | null;
export declare const Caption: TypographyComponent<'span'>;
export declare const Label: TypographyComponent<'label'>;
