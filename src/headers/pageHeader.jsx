import { forwardRef } from "react";
import { cx } from "../shared";

// children are the smaller lines under the title
const PageHeader = forwardRef(function PageHeader({ title, className, children, ...rest }, ref) {
  return (
    <header ref={ref} className={cx("ts-page-header", className)} {...rest}>
      <h1 className="ts-page-header__title">{title}</h1>
      {children ? <div className="ts-page-header__details">{children}</div> : null}
    </header>
  );
});

export default PageHeader;
