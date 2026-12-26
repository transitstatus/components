import { forwardRef } from "react";
import { cx } from "../shared";

const Code = forwardRef(function Code({ className, ...rest }, ref) {
  return <code ref={ref} className={cx("ts-code", className)} {...rest} />;
});

export default Code;
