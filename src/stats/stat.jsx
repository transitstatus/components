import { forwardRef } from "react";
import { extent } from "../charts/plain/scales";
import { linePath } from "../charts/plain/paths";
import { barColors, cx, number } from "../shared";

// One big number. `trend` is a list of values, drawn as a small line in `color`.
const Stat = forwardRef(function Stat({ value, label, note, trend, color, textColor, className, style, ...rest }, ref) {
  return (
    <div ref={ref} className={cx("ts-stat", className)} style={{ ...barColors(color, textColor), ...style }} {...rest}>
      <b className="ts-stat__value">{typeof value === "number" ? number(value) : value}</b>
      <span>{label}</span>
      {trend?.length > 1 ? (
        <svg
          className="ts-stat__trend"
          viewBox={`0 0 ${trend.length - 1} 100`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="ts-line__stroke"
            d={linePath(trend, { min: Math.min(0, extent(trend)[0]), max: extent(trend)[1] })}
          />
        </svg>
      ) : null}
      {note ? <span className="ts-stat__note">{note}</span> : null}
    </div>
  );
});

export default Stat;
