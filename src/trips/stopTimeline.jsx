import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// draws the line in `color` beside its children, which are <Stop>s
const StopTimeline = forwardRef(function StopTimeline({ color, textColor, className, style, ...rest }, ref) {
  return (
    <ol
      ref={ref}
      className={cx("ts-stop-timeline", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    />
  );
});

export default StopTimeline;
