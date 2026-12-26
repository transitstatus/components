import { forwardRef } from "react";
import { barColors, cx, linkOrButton } from "../shared";

const Button = forwardRef(function Button(
  { variant = "outline", size, fullWidth, color, textColor, className, style, ...rest },
  ref
) {
  const [Element, props] = linkOrButton(rest);
  return (
    <Element
      ref={ref}
      className={cx(
        "ts-button",
        variant === "solid" && "ts-button--solid",
        size && `ts-button--${size}`,
        fullWidth && "ts-button--full",
        className
      )}
      style={{ ...barColors(color, textColor), ...style }}
      {...props}
    />
  );
});

export default Button;
