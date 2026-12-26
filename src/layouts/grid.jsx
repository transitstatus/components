import { forwardRef } from "react";
import { cx } from "../shared";

// `columns` is a number of equal columns, or any grid-template-columns value
const Grid = forwardRef(function Grid({ as: Element = "div", columns = 2, gap, className, style, ...rest }, ref) {
  const gridTemplateColumns = typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns;
  return <Element ref={ref} className={cx("ts-grid", className)} style={{ gridTemplateColumns, gap, ...style }} {...rest} />;
});

export default Grid;
