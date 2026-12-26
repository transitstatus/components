import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// names what the page is about: a title, an optional action on the right, and children as lines below
const BarHeader = forwardRef(function BarHeader(
  { title, action, level = 2, color, textColor, className, style, children, ...rest },
  ref
) {
  const Title = `h${level}`;
  return (
    <div
      ref={ref}
      className={cx("ts-bar-header", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    >
      <div className="ts-bar-header__top">
        <Title className="ts-bar-header__title">{title}</Title>
        {action}
      </div>
      {children}
    </div>
  );
});

export default BarHeader;
