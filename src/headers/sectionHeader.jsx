import { forwardRef } from "react";
import { barColors, cx } from "../shared";

// the title bar above a list
const SectionHeader = forwardRef(function SectionHeader(
  { level = 2, size, color, textColor, className, style, ...rest },
  ref
) {
  const Tag = `h${level}`;
  return (
    <Tag
      ref={ref}
      className={cx("ts-section-header", size && `ts-section-header--${size}`, className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    />
  );
});

export default SectionHeader;
