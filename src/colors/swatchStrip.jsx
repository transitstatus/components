import { forwardRef } from "react";
import { across, markProps, Popup } from "../charts/chart";
import arrowKeys from "../charts/plain/arrowKeys";
import { barColors, cx } from "../shared";

// Several colors in one row. Each has a `color`, a `name` for the popup, and optionally a `label` below that.
const SwatchStrip = forwardRef(function SwatchStrip({ colors = [], className, ...rest }, ref) {
  return (
    <ol ref={ref} className={cx("ts-swatch-strip", className)} onKeyDown={arrowKeys} {...rest}>
      {colors.map(({ color, name = color, label }, i) => (
        <li key={i} {...markProps(i === 0, { ...barColors(color), "--ts-x": across(i, colors.length) })}>
          <Popup value={name} notes={[label]} />
        </li>
      ))}
    </ol>
  );
});

export default SwatchStrip;
