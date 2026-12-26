// Written by hand to match src/charts.js and src/charts/plain/. Nothing here needs React.

type Value = number | null | undefined;

/** Something along an axis. */
export interface AxisItem {
  label?: string;
  /** For the popup, if that should say more than the label. */
  name?: string;
  /** Shows this label on the axis. If nothing is marked, as many labels are shown as fit. */
  tick?: boolean;
}

interface Reading {
  /** How numbers are written. `toLocaleString` by default. */
  format?: (value: number) => string;
  /** Shown where there is no value. */
  empty?: string;
  /** What screen readers call the chart. The title by default. */
  label?: string;
}

export interface LineItem extends AxisItem {
  value: Value;
}

export interface LineChartOptions<Item extends LineItem = LineItem> extends Reading {
  data: Item[];
  /** Older versions of the same line, oldest first, drawn thin behind it. */
  past?: Value[][];
  /** Starts the scale near the lowest value instead of at 0. */
  fit?: boolean;
  /** Connects the points on both sides of a gap. */
  join?: boolean;
  /** Writes the number next to the highest point. On by default. */
  peak?: boolean;
  /** The point that is marked while nobody is pointing. The last one by default. */
  marked?: number;
  /** The popup's main line. `format` by default. */
  describe?: (value: number, item: Item) => string;
}

export interface Lane {
  label: string;
  values: Value[];
  /** 0 by default. */
  min?: number;
  /** The highest value by default, rounded up. */
  max?: number;
  /** Written after the label, instead of `min` and `max`. */
  range?: string;
  format?: (value: number) => string;
}

export interface LaneChartOptions {
  /** They need equally many values, taken at the same moments. The header shows the first one. */
  lanes: Lane[];
  /** What a moment is called, usually its time. */
  name?: (index: number) => string;
  /** Labels along the bottom. `at` is an index into the values. */
  ticks?: { at: number; label: string }[];
  /** The moment that is marked while nobody is pointing. The last one by default. */
  marked?: number;
  /** What screen readers call the chart. The title by default. */
  label?: string;
}

export interface GridRow extends AxisItem {
  /** One for every column. */
  values: Value[];
}

interface GridEnd<Row> {
  value: number;
  row: Row;
}

export interface GridChartOptions<Column extends AxisItem = AxisItem, Row extends GridRow = GridRow> extends Reading {
  columns: Column[];
  rows: Row[];
  /** Makes the lowest value the brightest. */
  invert?: boolean;
  /** The `[column, row]` that is marked while nobody is pointing. The newest of the brightest ones by default. */
  marked?: [number, number];
  /** Draws the column being pointed at as a line underneath. A function can add a note about it. */
  history?: boolean | ((ends: { first: GridEnd<Row>; last: GridEnd<Row> }) => string);
  /** The two ends of the color scale, dimmest first. */
  scale?: [string, string];
  /** A few words on how to read it. */
  hint?: string;
  /** Moves the hint and the color scale to the top right corner on wide screens, for data that is empty there. */
  corner?: boolean;
  /** The popup's main line. `format` by default. */
  describe?: (value: number, column: Column, row: Row) => string;
}

/** What drawing a chart returns, which is also what a Svelte action has to return. */
export interface Drawing<Options> {
  update: (options: Options) => void;
  destroy: () => void;
}

/** Each of these draws into an empty element inside a `.ts-chart`. */
export function lineChart<Item extends LineItem>(
  element: HTMLElement,
  options: LineChartOptions<Item>
): Drawing<LineChartOptions<Item>>;
export function laneChart(element: HTMLElement, options: LaneChartOptions): Drawing<LaneChartOptions>;
export function gridChart<Column extends AxisItem, Row extends GridRow>(
  element: HTMLElement,
  options: GridChartOptions<Column, Row>
): Drawing<GridChartOptions<Column, Row>>;

/** A `keydown` listener for the other charts. It moves focus to the nearest mark in the direction of the arrow. */
export function arrowKeys(event: KeyboardEvent): void;

/** Round numbers that cover `min` to `max`, such as `[0, 500, 1000]`. */
export function niceTicks(min: number, max: number, count?: number): number[];

/** The `d` attribute of a line, in a viewBox of `0 0 {values.length - 1} 100`. */
export function linePath(
  values: Value[],
  options: { min: number; max: number; join?: boolean; columns?: number }
): string;
