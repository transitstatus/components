import { forwardRef } from "react";
import { cx } from "../shared";

// the dark backdrop with the 800px column in the middle, one per page
const Page = forwardRef(function Page({ className, children, ...rest }, ref) {
  return (
    <div ref={ref} className={cx("ts-page", className)} {...rest}>
      <main className="ts-page__main">{children}</main>
    </div>
  );
});

export default Page;
