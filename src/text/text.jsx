import { forwardRef } from "react";
import { cx } from "../shared";

const Text = forwardRef(function Text({ as: Element = "p", size, struck, className, ...rest }, ref) {
  return (
    <Element
      ref={ref}
      className={cx("ts-text", size && `ts-text--${size}`, struck && "ts-text--struck", className)}
      {...rest}
    />
  );
});

export default Text;
