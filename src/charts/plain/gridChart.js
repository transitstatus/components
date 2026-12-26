import { cx, number } from "../../shared";
import { drawAxis, drawScale, fillPopup, make, readsInHeader, svg, titleOf, trackCursor } from "./parts";
import { gridPaths, linePath } from "./paths";
import { extent, isGap, niceTicks, tickIndexes } from "./scales";

const STEPS = 9;

/**
 * Draws thousands of values as a grid into an empty element inside a `.ts-chart`. The options are the props of
 * <GridChart>. Returns `{ update, destroy }`, like a Svelte action.
 */
const gridChart = (element, options) => {
  const root = make("div");
  const plot = make("div", "ts-chart__plot ts-cells-plot");
  const side = make("div", "ts-cells-plot__rows", { "aria-hidden": true });
  const cells = make("div", "ts-cells", { tabindex: 0, role: "slider", "aria-valuemin": 0 });
  const axis = make("div", "ts-chart__axis", { "aria-hidden": true });
  const column = make("span", "ts-cells__column");
  const cell = make("span", "ts-cells__cell");
  const popup = make("span", "ts-popup");
  plot.append(side, cells, axis);
  root.append(plot);
  element.append(root);

  // the column being pointed at, as a line over all the rows
  const history = make("div", "ts-cells-history", { "aria-hidden": true });
  const historyTitle = make("strong");
  const historyNote = make("span");
  const historyScale = make("div", "ts-chart__scale");
  const historyLine = make("div", "ts-line");
  const historyAxis = make("div", "ts-chart__axis");
  const historyCursor = make("span", "ts-line__cursor");
  const historyHead = make("p");
  const historyPlot = make("div", "ts-chart__plot");
  historyHead.append(historyTitle, historyNote);
  historyPlot.append(historyScale, historyLine, historyAxis);
  history.append(historyHead, historyPlot);

  let settings;
  let onMove;
  const show = trackCursor(
    cells,
    () => settings,
    (...at) => onMove(...at)
  );

  const drawKey = (scale, hint, corner) => {
    plot.querySelector(".ts-cells-plot__key")?.remove();
    if (!scale && !hint) return;
    const key = make("div", corner ? "ts-cells-plot__key ts-cells-plot__key--corner" : "ts-cells-plot__key");
    if (hint) {
      const words = make("p");
      words.textContent = hint;
      key.append(words);
    }
    if (scale) {
      const ramp = make("p", "ts-chart__ramp");
      const [from, to] = scale.map((word) => {
        const end = make("span");
        end.textContent = word;
        return end;
      });
      ramp.append(from, make("i"), to);
      key.append(ramp);
    }
    plot.append(key);
  };

  const drawHistory = (rows, i, row, { ticks, format, name, note }) => {
    const values = rows.map((r) => r.values[i]);
    const first = values.findIndex((value) => !isGap(value));
    const last = values.findLastIndex((value) => !isGap(value));
    historyTitle.textContent = name ?? "";
    if (first < 0) {
      historyNote.textContent = "";
      historyLine.replaceChildren();
      historyAxis.replaceChildren();
      return;
    }
    const range = { min: ticks[0], max: ticks.at(-1), join: true };
    const known = values.slice(first, last + 1);
    const ends = [first, last].map((n) => ({ value: values[n], row: rows[n] }));
    historyNote.textContent = typeof note === "function" ? note({ first: ends[0], last: ends[1] }) : "";
    drawAxis(
      historyAxis,
      first === last
        ? [[50, rows[first].label]]
        : [
            [0, rows[first].label],
            [100, rows[last].label]
          ]
    );
    historyLine.innerHTML = svg(known.length - 1, 100, `<path class="ts-line__stroke" d="${linePath(known, range)}"/>`);
    if (isGap(values[row])) return;
    historyLine.style.setProperty("--ts-x", last > first ? ((row - first) / (last - first)) * 100 : 50);
    historyLine.style.setProperty("--ts-y", (1 - (values[row] - range.min) / (range.max - range.min)) * 100);
    historyLine.append(historyCursor);
  };

  const update = ({
    columns = [],
    rows = [],
    invert,
    marked,
    history: note,
    scale,
    hint,
    corner,
    format = number,
    describe = format,
    empty = "–",
    label
  }) => {
    const [lowest, highest] = extent(...rows.map((row) => row.values));
    // brighter is higher, or turned around, lower
    const shades = invert
      ? rows.map((row) => row.values.map((v) => (isGap(v) ? v : lowest + highest - v)))
      : rows.map((row) => row.values);
    const center = (list) => (i) => ((i + 0.5) / list.length) * 100;
    const drawLabels = (target, list) =>
      drawAxis(
        target,
        tickIndexes(list, 30).map((i) => [center(list)(i), list[i].label])
      );

    drawLabels(side, rows);
    drawLabels(axis, columns);
    drawKey(scale, hint, corner);
    cells.style.setProperty("--ts-columns", columns.length);
    cells.style.setProperty("--ts-rows", rows.length);
    cells.innerHTML = svg(
      columns.length,
      Math.max(1, rows.length),
      gridPaths(shades, { min: lowest, max: highest, steps: STEPS })
        .map((path, i) => `<path class="ts-cells__step" style="--ts-step: ${(i + 1) / STEPS}" d="${path}"/>`)
        .join("")
    );
    if (columns.length && rows.length) cells.append(column, cell);

    if (note) root.append(history);
    else history.remove();
    const historyTicks = niceTicks(lowest, highest, 2);
    drawScale(historyScale, historyTicks, format);

    // the newest of the brightest cells, unless told otherwise
    const brightest = invert ? lowest : highest;
    const row = Math.max(
      0,
      rows.findLastIndex(({ values }) => values.includes(brightest))
    );
    cells.setAttribute("aria-label", label ?? titleOf(element));
    cells.setAttribute("aria-valuemax", Math.max(0, columns.length * rows.length - 1));
    settings = {
      columns: columns.length,
      rows: rows.length,
      marked: marked ?? [Math.max(0, rows[row]?.values.lastIndexOf(brightest) ?? 0), row]
    };
    onMove = (x, y, isPointing) => {
      const value = rows[y].values[x];
      const words = isGap(value) ? empty : describe(value, columns[x], rows[y]);
      const names = [columns[x], rows[y]].map((item) => item.name ?? item.label);
      cells.style.setProperty("--ts-x", (x / Math.max(1, columns.length - 1)) * 100);
      cells.style.setProperty("--ts-column", x);
      cells.style.setProperty("--ts-row", y);
      // above the cell, except near the top, where that would cover the title
      (readsInHeader(element) ? plot : cells).append(popup);
      popup.className = cx("ts-popup", isPointing && "ts-popup--open", y < rows.length * 0.2 && "ts-popup--below");
      fillPopup(popup, words, names);
      if (note) drawHistory(rows, x, y, { ticks: historyTicks, format, name: names[0], note });
      cells.setAttribute("aria-valuenow", y * columns.length + x);
      cells.setAttribute("aria-valuetext", [words, ...names].filter(Boolean).join(", "));
    };
    show();
  };

  update(options);
  return { update, destroy: () => root.remove() };
};

export default gridChart;
