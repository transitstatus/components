import { forwardRef } from "react";
import { cx } from "../shared";

// only the box, put it in a Field to give it a label
const Checkbox = forwardRef(function Checkbox({ className, ...rest }, ref) {
  return <input ref={ref} type="checkbox" className={cx("ts-checkbox", className)} {...rest} />;
});

export default Checkbox;
