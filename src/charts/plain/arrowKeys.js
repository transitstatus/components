/**
 * A `keydown` listener for the charts made of HTML. It moves focus to the nearest mark in the direction of the arrow, so a
 * chart is one stop for the Tab key instead of hundreds. Goes on the list or table, or once on the whole document.
 */
const arrowKeys = (event) => {
  const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key] ?? [];
  const from = event.target.closest(".ts-mark");
  if (dx === undefined || !from || event.altKey || event.ctrlKey || event.metaKey) return;

  const center = (mark) => {
    const box = mark.getBoundingClientRect();
    return [box.x + box.width / 2, box.y + box.height / 2];
  };
  const [x, y] = center(from);
  let nearest = null;
  let shortest = Infinity;
  for (const mark of from.closest(".ts-chart, .ts-consist, .ts-swatch-strip").querySelectorAll(".ts-mark")) {
    const [right, down] = center(mark).map((at, i) => at - [x, y][i]);
    const ahead = right * dx + down * dy;
    const sideways = Math.abs(right * dy + down * dx);
    // staying in the same row or column counts for more than being close
    if (ahead > 1 && ahead + sideways * 4 < shortest) [nearest, shortest] = [mark, ahead + sideways * 4];
  }

  event.preventDefault();
  nearest?.focus();
};

export default arrowKeys;
