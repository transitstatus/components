/** A missing value, such as a day without a price. */
export const isGap = (value) => value === null || value === undefined;

/** Round numbers that cover min to max, such as [0, 500, 1000]. Whole numbers stay whole, so there's no half a train. */
export const niceTicks = (min, max, count = 3) => {
  const whole = Number.isInteger(min) && Number.isInteger(max);
  const rough = (max - min || 1) / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((n) => n * power).find((n) => n >= rough && (!whole || Number.isInteger(n)));
  const first = Math.floor(min / step);
  const last = Math.max(first + 1, Math.ceil(max / step));
  return Array.from({ length: last - first + 1 }, (_, i) => +((first + i) * step).toPrecision(12));
};

/** Which labels an axis shows: the items marked `tick`, or else as many evenly spaced ones as fit in the 400px column. */
export const tickIndexes = (items, space = 8) => {
  const marked = items.flatMap((item, i) => (item.tick ? [i] : []));
  if (marked.length) return marked;
  const longest = items.reduce((most, { label }) => Math.max(most, String(label ?? "").length), 0);
  const every = Math.ceil((items.length * (longest * 6.5 + space)) / 340);
  return items.flatMap(({ label }, i) => (label && i % every === 0 ? [i] : []));
};

/** The lowest and highest value of all the lists, skipping gaps. Math.max(...values) fails on very long ones. */
export const extent = (...lists) => {
  let min = Infinity;
  let max = -Infinity;
  for (const list of lists) {
    for (const value of list) {
      if (isGap(value)) continue;
      if (value < min) min = value;
      if (value > max) max = value;
    }
  }
  return min > max ? [0, 0] : [min, max];
};
