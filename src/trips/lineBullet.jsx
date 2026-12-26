import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// names a line in its own color, for transfers, alerts and tables
const LineBullet = forwardRef(function LineBullet({ round, color, textColor, className, style, ...rest }, ref) {
  return (
    <span
      ref={ref}
      className={cx("ts-line-bullet", round && "ts-line-bullet--round", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    />
  );
});

export default LineBullet;
