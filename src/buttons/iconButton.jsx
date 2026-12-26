import { forwardRef } from "react";
import { cx } from "../shared";

// `label` is what screen readers announce, since an icon has no text. `pressed` is for toggles such as a favorite heart.
const IconButton = forwardRef(function IconButton({ label, pressed, className, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      className={cx("ts-icon-button", className)}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      {...rest}
    />
  );
});

export default IconButton;
