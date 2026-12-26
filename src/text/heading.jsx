import { forwardRef } from "react";
import { cx } from "../shared";

// `level` is the tag (h1 to h6), `size` is how big it looks if that should be different
const Heading = forwardRef(function Heading({ level = 2, size = level, className, ...rest }, ref) {
  const Tag = `h${level}`;
  return <Tag ref={ref} className={cx("ts-heading", `ts-heading--${size}`, className)} {...rest} />;
});

export default Heading;
