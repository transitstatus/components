// Written by hand to match src/. When a component's props change, change them here too.
import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactElement, ReactNode } from "react";
import type { AxisItem, GridChartOptions, GridRow, LaneChartOptions, LineChartOptions, LineItem } from "./charts.js";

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

interface ListRowProps extends Colors {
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

export const ListRow: LinkOrButton<ListRowProps>;
export const Badge: Fixed<"span", Colors>;
export const ListMessage: WithAs<"p">;

// Forms

export const Input: Fixed<"input", { variant?: "outline" | "solid"; size?: Size }>;
export const Select: Fixed<"select", { variant?: "outline" | "solid"; size?: Size }>;
export const Checkbox: Fixed<"input">;
export const Field: Fixed<"label", { label: ReactNode; stacked?: boolean; size?: Size }>;

// Collapsible sections

export const Collapsible: Fixed<"details", Colors & { title: ReactNode; size?: Size }>;

// Trips and stations

export const LineBullet: Fixed<"span", Colors & { /** For systems whose bullets are round. */ round?: boolean }>;
/** Its children are Stops. */
export const StopTimeline: Fixed<"ol", Colors>;
export const Stop: LinkOrButton<
  ListRowProps & {
    /** The train has left this stop. */
    passed?: boolean;
    /** The train is on its way to this stop, or at it with "here". */
    train?: boolean | "here";
    /** This row stands in for several stops. */
    more?: boolean;
  }
>;
export const TripProgress: Fixed<
  "div",
  {
    /** From 0 to 100. */
    value: number;
    from?: ReactNode;
    fromNote?: ReactNode;
    to?: ReactNode;
    toNote?: ReactNode;
    /** What screen readers announce. The two ends by default. */
    label?: string;
  }
>;
/** `value` and `note` are shown when there are no trains. */
export const NextTrains: LinkOrButton<ListRowProps & { trains: { value: ReactNode; note?: ReactNode }[] }>;
export const ServiceMark: Fixed<
  "svg",
  {
    status?: "live" | "scheduled" | "cancelled";
    /** What screen readers announce. The status by default. */ label?: string;
  }
>;
export const Consist: <Car extends { number: ReactNode; /** From 0 to 100. */ load?: number | null; name?: ReactNode }>(
  props: PropsOf<
    "ol",
    Colors & {
      /** Front first. */
      cars: Car[];
      /** The popup's main line. A percentage by default. */
      describe?: (load: number, car: Car) => ReactNode;
    }
  >
) => ReactElement;

// Stats

export const Stat: Fixed<
  "div",
  Colors & { value: ReactNode; label?: ReactNode; note?: ReactNode; /** Drawn as a small line. */ trend?: number[] }
>;
export const Meter: Fixed<
  "div",
  Colors & {
    label: ReactNode;
    value: number;
    /** 100 by default. */
    max?: number;
    /** Marked on the bar, on the same scale as `value`. */
    goal?: number;
    /** Written on the right. A percentage by default. */
    text?: ReactNode;
  }
>;
export const RankedList: Fixed<
  "ol",
  Colors & {
    /** Highest first. Everything a ListRow accepts works here too. */
    items: (Omit<ListRowProps, "value"> & { value: number; [prop: string]: unknown })[];
    /** The value of a full bar. The highest one by default. */
    max?: number;
    format?: (value: number) => ReactNode;
  }
>;
/** Cells with numbers in them get the class `ts-table__number`. */
export const Table: Fixed<"table">;

// Colors

/** The children are the caption. */
export const Swatch: Fixed<"div", { /** Any CSS background works, including gradients. */ color?: string; size?: Size }>;
export const SwatchStrip: Fixed<
  "ol",
  { colors: { color: string; /** The popup's main line. The color itself by default. */ name?: ReactNode; label?: ReactNode }[] }
>;

// Charts

interface ChartProps extends Colors {
  title?: ReactNode;
  /** Smaller line above the title. */
  overline?: ReactNode;
  /** Shown on the right. */
  value?: ReactNode;
  /** Smaller line under the value. */
  note?: ReactNode;
  /** Where to show what is being pointed at: in a popup next to it, or in the header instead of `value`. */
  readout?: "popup" | "header";
}

interface Height {
  /** Of the plot, in pixels. */
  height?: number;
}

interface Format {
  /** How numbers are written. `toLocaleString` by default. */
  format?: (value: number) => string;
}

type ChartOf<Own> = PropsOf<"figure", ChartProps & Own>;

interface ColumnItem extends AxisItem {
  value: number | null | undefined;
  /** Not over yet, so it's drawn darker. */
  partial?: boolean;
}

export const ColumnChart: <Item extends ColumnItem>(
  props: ChartOf<
    Height &
      Format & {
        data: Item[];
        /** Writes the number above the highest column. On by default. */
        peak?: boolean;
        /** The popup's main line. `format` by default. */
        describe?: (value: number, item: Item) => ReactNode;
        /** Shown where there is no value. */
        empty?: ReactNode;
      }
  >
) => ReactElement;

export const LineChart: <Item extends LineItem>(props: ChartOf<Height & LineChartOptions<Item>>) => ReactElement;

interface BarItem extends Colors {
  label: ReactNode;
  value?: number;
  /** Instead of `value`, up to three parts that are stacked. */
  values?: number[];
  /** Added to the popup, if there is no `series`. */
  name?: ReactNode;
}

export const BarChart: <Item extends BarItem>(
  props: ChartOf<
    Format & {
      data: Item[];
      /** What the `values` are, for the legend and the popup. */
      series?: string[];
      /** The popup's main line. The total by default. */
      describe?: (total: number, item: Item) => ReactNode;
    }
  >
) => ReactElement;

interface HeatmapRow {
  label: string;
  /** For the popup, if that should say more than the label. */
  name?: string;
  values: (number | null | undefined)[];
}

export const Heatmap: <Column extends AxisItem | string, Row extends HeatmapRow>(
  props: ChartOf<
    Format & {
      /** Labels, or objects if the popup should say more than the label. */
      columns: Column[];
      rows: Row[];
      /** The two ends of the color scale, dimmest first. */
      scale?: [string, string];
      /** The popup's main line. `format` by default. */
      describe?: (value: number, column: Column extends string ? AxisItem : Column, row: Row) => ReactNode;
    }
  >
) => ReactElement;

export const CalendarHeatmap: (
  props: ChartOf<
    Format & {
      year: number;
      /** A value for each day that has one, by date: `{ "2026-08-14": 3 }`. */
      data: Record<string, number>;
      /** The popup's main line, also for days without a value, which are 0. `format` by default. */
      describe?: (value: number) => ReactNode;
      /** For the names of months and days, if it isn't the browser's language. */
      locale?: string;
    }
  >
) => ReactElement;

export const WaitStrip: (
  props: ChartOf<{
    /** When each train came, in order. */
    rows: { label: ReactNode; times: (Date | number)[] }[];
    /** Waits of this many minutes stand out. */
    long?: number;
    /** The popup's main line. "7 min" by default. */
    describe?: (minutes: number) => ReactNode;
    formatTime?: (time: number) => string;
  }>
) => ReactElement;

/** Shows what is being pointed at in the header, unless `readout` is "popup". `height` is the height of each lane. */
export const LaneChart: (props: ChartOf<Height & LaneChartOptions>) => ReactElement;

export const GridChart: <Column extends AxisItem, Row extends GridRow>(
  props: ChartOf<Height & GridChartOptions<Column, Row>>
) => ReactElement;
