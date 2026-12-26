import { cx, number } from "../../shared";
import { drawAxis, drawScale, fillPopup, make, placeBeside, readsInHeader, svg, titleOf, trackCursor } from "./parts";
import { areaPath, linePath } from "./paths";
import { extent, isGap, niceTicks, tickIndexes } from "./scales";

/**
 * Draws a line into an empty element inside a `.ts-chart`. The options are the props of <LineChart>. Returns
 * `{ update, destroy }` like a Svelte action does, so `<div use:lineChart={options}>` works too.
 */
const lineChart = (element, options) => {
  const plot = make("div", "ts-chart__plot");
  const scale = make("div", "ts-chart__scale", { "aria-hidden": true });
  const line = make("div", "ts-line", { tabindex: 0, role: "slider", "aria-valuemin": 0 });
  const axis = make("div", "ts-chart__axis", { "aria-hidden": true });
  const cursor = make("span", "ts-line__cursor");
  const popup = make("span", "ts-popup");
  plot.append(scale, line, axis);
  element.append(plot);

  let settings;
  let onMove;
  const show = trackCursor(
    line,
    () => settings,
    (...at) => onMove(...at)
  );

  const update = ({
    data = [],
    past = [],
    fit,
    join,
    peak = true,
    marked,
    format = number,
    describe = format,
    empty = "–",
    label
  }) => {
    const values = data.map((point) => point.value);
    const versions = [values, ...[...past].reverse()]; // newest first
    const [lowest, highest] = extent(...versions);
    const ticks = niceTicks(fit ? lowest : Math.min(0, lowest), highest);
    const range = { min: ticks[0], max: ticks.at(-1), join };
    const last = data.length - 1;
    const left = (i) => (last > 0 ? (i / last) * 100 : 50);
    const top = (value) => (1 - (value - range.min) / (range.max - range.min)) * 100;
    // where the line itself has a gap, an older version may still know
    const newest = (i) => versions.map((version) => version[i]).find((value) => !isGap(value));

    drawScale(scale, ticks, format);
    drawAxis(
      axis,
      tickIndexes(data, 30).map((i) => [left(i), data[i].label])
    );
    line.innerHTML = svg(
      last,
      100,
      past
        .map(
          (version, i) =>
            `<path class="ts-line__past" style="--ts-age: ${(i + 1) / past.length}" d="${linePath(version, range)}"/>`
        )
        .join("") +
        (fit ? "" : `<path class="ts-line__area" d="${areaPath(values, range)}"/>`) +
        `<path class="ts-line__stroke" d="${linePath(values, range)}"/>`
    );

    const highestAt = values.indexOf(highest);
    if (peak && highest > 0 && highestAt >= 0) {
      const mark = make("span", "ts-line__peak");
      mark.textContent = format(highest);
      mark.style.setProperty("--ts-x", left(highestAt));
      mark.style.setProperty("--ts-y", top(highest));
      line.append(mark);
    }
    if (data.length) line.append(cursor);

    line.setAttribute("aria-label", label ?? titleOf(element));
    line.setAttribute("aria-valuemax", Math.max(0, last));
    settings = {
      columns: data.length,
      onEdges: true,
      marked: [
        marked ??
          Math.max(
            0,
            values.findLastIndex((value) => !isGap(value))
          )
      ]
    };
    onMove = (i, _, isPointing) => {
      const value = newest(i);
      const known = value !== undefined;
      const name = data[i].name ?? data[i].label;
      const words = known ? describe(value, data[i]) : empty;
      line.style.setProperty("--ts-x", left(i));
      line.style.setProperty("--ts-y", known ? top(value) : 50);
      cursor.className = cx(
        "ts-line__cursor",
        !isPointing && "ts-line__cursor--resting",
        !known && "ts-line__cursor--empty"
      );
      (readsInHeader(element) ? plot : line).append(popup);
      placeBeside(popup, left(i), isPointing);
      fillPopup(popup, words, [name]);
      line.setAttribute("aria-valuenow", i);
      line.setAttribute("aria-valuetext", name ? `${name}: ${words}` : words);
    };
    show();
  };

  update(options);
  return { update, destroy: () => plot.remove() };
};

export default lineChart;
