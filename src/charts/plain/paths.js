import { isGap } from "./scales";

// Every path is drawn in a viewBox of `0 0 {points - 1} 100` that CSS stretches to fit, so nothing has to be measured, or
// drawn again when the page is resized.

/**
 * The `d` attribute of a line through `values`. A gap in the values is a gap in the line, unless `join` is set.
 * With more points than `columns`, each column keeps its first, lowest, highest and last one. More wouldn't be visible.
 */
export const linePath = (values, { min, max, join = false, columns = 800 }) => {
  const size = Math.ceil(values.length / columns);
  let path = "";
  let drawing = false;
  for (let start = 0; start < values.length; start += size) {
    let keep = [];
    for (let i = start; i < Math.min(start + size, values.length); i++) {
      if (isGap(values[i])) continue;
      if (!keep.length) keep = [i, i, i, i];
      if (values[i] < values[keep[1]]) keep[1] = i;
      if (values[i] > values[keep[2]]) keep[2] = i;
      keep[3] = i;
    }
    if (!keep.length && !join) drawing = false;
    for (const i of [...new Set(keep)].sort((a, b) => a - b)) {
      path += `${drawing ? "L" : "M"}${i} ${+((1 - (values[i] - min) / (max - min || 1)) * 100).toFixed(2)}`;
      drawing = true;
    }
  }
  return path;
};

/** The same line closed along the bottom, for the fill under it. */
export const areaPath = (values, options) =>
  linePath(values, options).replace(/M(\d+) [^M]*/g, (part, firstX) => `${part}V100H${firstX}Z`);

/**
 * A grid of values as one path per color step, lowest first. Neighbors with the same step become one rectangle, so
 * thousands of cells end up as a handful of elements. Gaps are left out.
 */
export const gridPaths = (rows, { min, max, steps }) => {
  const paths = Array(steps).fill("");
  const stepOf = (value) =>
    isGap(value) ? -1 : Math.min(steps - 1, Math.floor(((value - min) / (max - min || 1)) * steps));
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const step = stepOf(row[x]);
      let end = x + 1;
      while (end < row.length && stepOf(row[end]) === step) end++;
      if (step >= 0) paths[step] += `M${x} ${y}h${end - x}v1h${x - end}z`;
      x = end;
    }
  });
  return paths;
};
