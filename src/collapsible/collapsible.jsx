import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// A native <details>, so `open` and `onToggle` work as they do there.
const Collapsible = forwardRef(function Collapsible(
  { title, size, color, textColor, className, children, ...rest },
  ref
) {
  return (
    <details ref={ref} className={cx("ts-collapsible", size && `ts-collapsible--${size}`, className)} {...rest}>
      <summary className="ts-collapsible__title" style={barColors(color, textColor)}>
        {title}
      </summary>
      <div className="ts-collapsible__content">{children}</div>
    </details>
  );
});

export default Collapsible;
