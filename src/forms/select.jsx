import { forwardRef } from "react";
import { cx } from "../shared";

const Select = forwardRef(function Select({ variant = "outline", size, className, ...rest }, ref) {
  return (
    <select
      ref={ref}
      className={cx("ts-input", variant === "solid" && "ts-input--solid", size && `ts-input--${size}`, className)}
      {...rest}
    />
  );
});

export default Select;
