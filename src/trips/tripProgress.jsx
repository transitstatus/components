import { forwardRef } from "react";
import { cx } from "../shared";

// How far along a trip is, from 0 to 100. Drawn in the text color, so it fits in a BarHeader or any other bar.
const TripProgress = forwardRef(function TripProgress(
  {
    value = 0,
    from,
    fromNote,
    to,
    toNote,
    label = [from, to].filter((end) => typeof end === "string").join(" – "),
    className,
    style,
    ...rest
  },
  ref
) {
  const done = Math.min(100, Math.max(0, value));
  return (
    <div ref={ref} className={cx("ts-trip-progress", className)} style={{ "--ts-value": done, ...style }} {...rest}>
      <div
        className="ts-trip-progress__track"
        role="progressbar"
        aria-label={label || undefined}
        aria-valuenow={Math.round(done)}
      />
      {from || to ? (
        <p className="ts-trip-progress__ends">
          <span>
            <b>{from}</b>
            {fromNote}
          </span>
          <span>
            <b>{to}</b>
            {toNote}
          </span>
        </p>
      ) : null}
    </div>
  );
});

export default TripProgress;
