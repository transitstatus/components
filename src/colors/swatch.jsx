import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// A color with its caption below, like a paint chip. Nothing is written on the color, so it can be any color.
const Swatch = forwardRef(function Swatch({ color, size, className, children, ...rest }, ref) {
  return (
    <div ref={ref} className={cx("ts-swatch", size === "sm" && "ts-swatch--sm", className)} {...rest}>
      <div className="ts-swatch__color" style={barColors(color)} />
      {children ? <div className="ts-swatch__caption">{children}</div> : null}
    </div>
  );
});

export default Swatch;
