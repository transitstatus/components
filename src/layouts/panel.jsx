import { forwardRef } from "react";
import { barColors, cx } from "../shared";

const Panel = forwardRef(function Panel({ as: Element = "div", color, textColor, className, style, ...rest }, ref) {
  return (
    <Element
      ref={ref}
      className={cx("ts-panel", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    />
  );
});

export default Panel;
