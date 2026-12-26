import { forwardRef } from "react";
import { barColors, cx, linkOrButton } from "../shared";

// the full-width colored bar used for routes, stops and "Go Back"
const BarButton = forwardRef(function BarButton({ color, textColor, className, style, ...rest }, ref) {
  const [Element, props] = linkOrButton(rest);
  return (
    <Element
      ref={ref}
      className={cx("ts-bar-button", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...props}
    />
  );
});

export default BarButton;
