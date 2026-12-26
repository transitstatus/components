import { forwardRef } from "react";
import { cx } from "../shared";

const TextLink = forwardRef(function TextLink({ as: Element = "a", external, className, ...rest }, ref) {
  const newTab = external ? { target: "_blank", rel: "noopener" } : null;
  return <Element ref={ref} className={cx("ts-link", className)} {...newTab} {...rest} />;
});

export default TextLink;
