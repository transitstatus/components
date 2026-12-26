import { forwardRef } from "react";
import { cx } from "../shared";

// stands in for a list that is empty, loading or failed to load
const ListMessage = forwardRef(function ListMessage({ as: Element = "p", className, ...rest }, ref) {
  return <Element ref={ref} className={cx("ts-list-message", className)} {...rest} />;
});

export default ListMessage;
