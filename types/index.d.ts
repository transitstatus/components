// Written by hand to match src/. When a component's props change, change them here too.
import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactElement, ReactNode } from "react";

type Size = "sm" | "md";
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** A component's own props, plus everything the element it renders accepts. */
type PropsOf<Element extends ElementType, Own> = Own & Omit<ComponentPropsWithRef<Element>, keyof Own>;

/** A component that always renders the same element. */
type Fixed<Element extends ElementType, Own = {}> = (props: PropsOf<Element, Own>) => ReactElement;

/** A component whose element can be changed with `as`. */
type WithAs<Default extends ElementType, Own = {}> = <Element extends ElementType = Default>(
  props: PropsOf<Element, Own & { as?: Element }>
) => ReactElement;

interface Colors {
  /** Background. Any CSS background works, including gradients. */
  color?: string;
  textColor?: string;
}

/** Renders `as` if given, a link if there is an `href`, and a button otherwise. */
type LinkOrButton<Own> = <Element extends ElementType = "button">(
  props: PropsOf<Element, Own & { as?: Element; href?: string; target?: string; rel?: string; disabled?: boolean }>
) => ReactElement;

// Text

export const Heading: Fixed<"h2", { level?: HeadingLevel; /** Looks like this level instead. */ size?: HeadingLevel }>;
export const Text: WithAs<"p", { size?: "sm" | "lg"; struck?: boolean }>;
export const TextLink: WithAs<"a", { /** Opens in a new tab. */ external?: boolean }>;
export const Code: Fixed<"code">;

// Buttons

export const Button: LinkOrButton<
  Colors & { variant?: "outline" | "solid"; size?: Size; fullWidth?: boolean; style?: CSSProperties }
>;
export const BarButton: LinkOrButton<Colors & { style?: CSSProperties }>;
export const IconButton: Fixed<
  "button",
  { /** What screen readers announce. */ label: string; /** For toggles. */ pressed?: boolean }
>;

// Headers

export const PageHeader: Fixed<"header", { title: ReactNode }>;
export const SectionHeader: Fixed<"h2", Colors & { level?: HeadingLevel; size?: Size }>;
export const BarHeader: Fixed<"div", Colors & { title: ReactNode; action?: ReactNode; level?: HeadingLevel }>;

// Layouts

export const Page: Fixed<"div">;
export const Stack: WithAs<"div", { /** Limits it to the 400px column. */ narrow?: boolean; gap?: number | string }>;
export const Row: WithAs<
  "div",
  { gap?: number | string; align?: CSSProperties["alignItems"]; justify?: CSSProperties["justifyContent"] }
>;
export const Grid: WithAs<
  "div",
  { /** Equal columns, or any grid-template-columns value. */ columns?: number | string; gap?: number | string }
>;
export const Panel: WithAs<"div", Colors>;

// List rows

export const ListRow: LinkOrButton<
  Colors & {
    title?: ReactNode;
    /** Smaller line above the title. */
    overline?: ReactNode;
    /** Shown on the right. */
    value?: ReactNode;
    /** Smaller line under the value. */
    note?: ReactNode;
    dimmed?: boolean;
    struck?: boolean;
    style?: CSSProperties;
  }
>;
export const Badge: Fixed<"span", Colors>;
export const ListMessage: WithAs<"p">;

// Forms

export const Input: Fixed<"input", { variant?: "outline" | "solid"; size?: Size }>;
export const Select: Fixed<"select", { variant?: "outline" | "solid"; size?: Size }>;
export const Checkbox: Fixed<"input">;
export const Field: Fixed<"label", { label: ReactNode; stacked?: boolean; size?: Size }>;

// Collapsible sections

export const Collapsible: Fixed<"details", Colors & { title: ReactNode; size?: Size }>;
