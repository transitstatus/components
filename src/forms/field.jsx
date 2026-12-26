import { forwardRef } from "react";
import { cx } from "../shared";

// Labels whatever control is inside it. It renders a <label>, so no id or htmlFor is needed.
const Field = forwardRef(function Field({ label, stacked, size, className, children, ...rest }, ref) {
  return (
    <label
      ref={ref}
      className={cx("ts-field", stacked && "ts-field--stacked", size && `ts-field--${size}`, className)}
      {...rest}
    >
      <span>{label}</span>
      {children}
    </label>
  );
});

export default Field;
