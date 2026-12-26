import { number } from "../../shared";
import { drawAxis, fillPopup, make, placeBeside, readsInHeader, svg, titleOf, trackCursor } from "./parts";
import { areaPath, linePath } from "./paths";
import { extent, isGap, niceTicks } from "./scales";

/**
 * Draws several lines that share a time axis into an empty element inside a `.ts-chart`, made to be read in its header:
 * `.ts-chart--readout-header`. The options are the props of <LaneChart>. Returns `{ update, destroy }`, like a Svelte action.
 */
const laneChart = (element, options) => {
  const plot = make("div");
  const lanes = make("div", "ts-lanes", { tabindex: 0, role: "slider", "aria-valuemin": 0 });
  const axis = make("div", "ts-chart__axis", { "aria-hidden": true });
  const popup = make("span", "ts-popup");
  plot.append(lanes, axis);
  element.append(plot);

  let settings;
  let onMove;
  const show = trackCursor(
    lanes,
    () => settings,
    (...at) => onMove(...at)
  );

  const drawLane = ({
    label,
    values,
    min = 0,
    max = niceTicks(min, extent(values)[1]).at(-1),
    format = number,
    range
  }) => {
    const lane = make("div", "ts-lane");
    const name = make("span", "ts-lane__label");
    const small = make("small");
    small.textContent = range ?? `${min} – ${format(max)}`;
    name.append(label, small);
    const drawing = make("div", "ts-lane__plot");
    const scale = { min, max };
    drawing.innerHTML = svg(
      values.length - 1,
      100,
      `<path class="ts-line__area" d="${areaPath(values, scale)}"/><path class="ts-line__stroke" d="${linePath(values, scale)}"/>`
    );
    lane.append(name, make("span", "ts-lane__value"), drawing);
    return lane;
  };

  const update = ({ lanes: list = [], name = () => "", ticks = [], marked, label }) => {
    const count = Math.max(0, ...list.map((lane) => lane.values.length));
    lanes.replaceChildren(...list.map(drawLane));
    drawAxis(
      axis,
      ticks.filter(({ at }) => at < count).map(({ at, label }) => [(at / Math.max(1, count - 1)) * 100, label])
    );

    const readouts = [...lanes.querySelectorAll(".ts-lane__value")];
    const read = ({ values, format = number }, i) => (isGap(values[i]) ? "–" : format(values[i]));
    lanes.setAttribute("aria-label", label ?? titleOf(element));
    lanes.setAttribute("aria-valuemax", Math.max(0, count - 1));
    settings = { columns: count, onEdges: true, marked: [marked ?? Math.max(0, count - 1)] };
    onMove = (i, _, isPointing) => {
      const left = (i / Math.max(1, count - 1)) * 100;
      lanes.style.setProperty("--ts-x", left);
      list.forEach((lane, n) => (readouts[n].textContent = read(lane, i)));
      (readsInHeader(element) ? plot : lanes).append(popup);
      placeBeside(popup, left, isPointing);
      fillPopup(popup, read(list[0], i), [name(i)]);
      lanes.setAttribute("aria-valuenow", i);
      lanes.setAttribute(
        "aria-valuetext",
        [name(i), ...list.map((lane) => `${lane.label} ${read(lane, i)}`)].filter(Boolean).join(", ")
      );
    };
    show();
  };

  update(options);
  return { update, destroy: () => plot.remove() };
};

export default laneChart;
