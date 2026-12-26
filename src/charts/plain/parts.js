import { cx } from "../../shared";

// The pieces the three drawn charts share. Labels are always set as text, never as HTML, because they often come from data.

export const make = (tag, className = "", attributes = {}) => {
  const element = document.createElement(tag);
  element.className = className;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  return element;
};

const text = (tag, content) => {
  const element = make(tag);
  element.textContent = content;
  return element;
};

/** Only for paths made here, since it is used as HTML. */
export const svg = (width, height, paths) =>
  `<svg viewBox="0 0 ${Math.max(1, width)} ${height}" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>`;

/** The numbers up the left side. Each brings its own gridline. */
export const drawScale = (element, ticks, format) =>
  element.replaceChildren(
    ...ticks
      .map((tick) => {
        const line = make("span");
        line.append(text("span", format(tick)));
        return line;
      })
      .reverse()
  );

/** Labels along an axis, as `[position from 0 to 100, label]`. */
export const drawAxis = (element, labels) =>
  element.replaceChildren(
    ...labels.map(([at, label]) => {
      const element = text("span", label);
      element.style.setProperty("--ts-at", at);
      return element;
    })
  );

/** `value` is the big line, `notes` are the small ones under it. */
export const fillPopup = (popup, value, notes) =>
  popup.replaceChildren(text("b", value), ...notes.filter(Boolean).map((note) => text("span", note)));

/** Puts a popup beside the cursor, on the side with more room. `x` is from 0 to 100. */
export const placeBeside = (popup, x, isOpen) => {
  popup.className = cx("ts-popup", x > 50 ? "ts-popup--before" : "ts-popup--after", isOpen && "ts-popup--open");
};

/** What screen readers call a chart, unless it is given a `label`. */
export const titleOf = (element) =>
  element.closest(".ts-chart")?.querySelector(".ts-list-row__title")?.textContent ?? "";

/** Whether values go in the header instead of a popup. */
export const readsInHeader = (element) => Boolean(element.closest(".ts-chart--readout-header"));

/**
 * Follows the mouse, a finger or the arrow keys over `element` and calls `onMove(column, row, isPointing)`. When nobody
 * is pointing it goes back to `marked`. `settings()` is asked every time, because the data can change in between:
 * `columns`, `rows`, `marked` as `[column, row]`, and `onEdges` for lines, whose first and last point are on the edges.
 *
 * Returns a function to call after the data changed. It keeps whatever is being pointed at.
 */
export const trackCursor = (element, settings, onMove) => {
  let at = null;

  const show = () => {
    const { columns, rows = 1, marked } = settings();
    if (!columns || !rows) return;
    const inside = (n, size) => Math.max(0, Math.min(size - 1, n));
    const [x, y = 0] = at ?? marked;
    if (at) at = [inside(x, columns), inside(y, rows)];
    onMove(...(at ?? [x, y]), at !== null);
  };

  const point = (event) => {
    const { columns, rows = 1, onEdges } = settings();
    const box = element.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width;
    const down = (event.clientY - box.top) / box.height;
    at = [onEdges ? Math.round(across * (columns - 1)) : Math.floor(across * columns), Math.floor(down * rows)];
    show();
  };

  const stop = () => {
    at = null;
    show();
  };

  element.addEventListener("pointermove", point);
  element.addEventListener("pointerdown", point); // a tap doesn't move
  // a lifted finger leaves the popup open, because it was in the way until then
  element.addEventListener("pointerleave", (event) => event.pointerType === "mouse" && stop());
  element.addEventListener("blur", stop);
  element.addEventListener("focus", () => {
    if (!element.matches(":focus-visible")) return; // only for the keyboard, not after a click
    at = settings().marked;
    show();
  });
  element.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return; // the browser's own shortcuts
    const { columns, rows = 1, marked } = settings();
    const [x, y = 0] = at ?? marked;
    const step = event.shiftKey ? Math.ceil(columns / 20) : 1;
    const next = {
      ArrowLeft: [x - step, y],
      ArrowRight: [x + step, y],
      ArrowUp: rows > 1 && [x, y - 1],
      ArrowDown: rows > 1 && [x, y + 1],
      Home: [0, y],
      End: [columns - 1, y]
    }[event.key];
    if (!next) return;
    event.preventDefault();
    at = next;
    show();
  });

  return show;
};
