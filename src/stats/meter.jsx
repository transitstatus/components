import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// A share of a whole, with an optional `goal` on the same scale. `text` is written on the right, a percentage by default.
const Meter = forwardRef(function Meter(
  {
    label,
    value = 0,
    max = 100,
    goal,
    text = (value / max).toLocaleString([], { style: "percent" }),
    color,
    textColor,
    className,
    style,
    ...rest
  },
  ref
) {
  const share = (amount) => Math.min(100, Math.max(0, (amount / max) * 100));
  return (
    <div ref={ref} className={cx("ts-meter", className)} style={{ ...barColors(color, textColor), ...style }} {...rest}>
      <p className="ts-meter__label">
        <span>{label}</span>
        <b>{text}</b>
      </p>
      <div
        className="ts-meter__track"
        role="meter"
        aria-label={typeof label === "string" ? label : undefined}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuetext={typeof text === "string" ? text : undefined}
        style={{ "--ts-value": share(value) }}
      >
        {goal === undefined ? null : <span className="ts-meter__goal" style={{ "--ts-at": share(goal) }} />}
      </div>
    </div>
  );
});

export default Meter;
