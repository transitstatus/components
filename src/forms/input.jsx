import { forwardRef } from "react";
import { cx } from "../shared";

const Input = forwardRef(function Input({ variant = "outline", size, className, ...rest }, ref) {
  return (
    <input
      ref={ref}
      className={cx("ts-input", variant === "solid" && "ts-input--solid", size && `ts-input--${size}`, className)}
      {...rest}
    />
  );
});

export default Input;
