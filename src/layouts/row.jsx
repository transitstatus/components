import { forwardRef } from "react";
import { cx } from "../shared";

const Row = forwardRef(function Row({ as: Element = "div", gap, align, justify, className, style, ...rest }, ref) {
  return (
    <Element
      ref={ref}
      className={cx("ts-row", className)}
      style={{ gap, alignItems: align, justifyContent: justify, ...style }}
      {...rest}
    />
  );
});

export default Row;
