import { forwardRef } from "react";
import { cx } from "../shared";

// `narrow` limits it to the 400px column that lists are shown in
const Stack = forwardRef(function Stack({ as: Element = "div", narrow, gap, className, style, ...rest }, ref) {
  return (
    <Element
      ref={ref}
      className={cx("ts-stack", narrow && "ts-stack--narrow", className)}
      style={{ gap, ...style }}
      {...rest}
    />
  );
});

export default Stack;
