import { forwardRef } from "react";
import { barColors, cx } from "../shared";

const Badge = forwardRef(function Badge({ color, textColor, className, style, ...rest }, ref) {
  return (
    <span
      ref={ref}
      className={cx("ts-badge", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    />
  );
});

export default Badge;
