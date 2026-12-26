import { forwardRef } from "react";
import { cx } from "../shared";

const drawings = {
  live: (
    <>
      <circle cx="3" cy="13" r="1.6" fill="currentColor" />
      <path d="M3 7.5A5.5 5.5 0 0 1 8.5 13" />
      <path d="M3 2A11 11 0 0 1 14 13" />
    </>
  ),
  scheduled: (
    <>
      <circle cx="8" cy="8" r="6.8" />
      <path d="M8 4.2V8l2.6 1.8" />
    </>
  ),
  cancelled: (
    <>
      <circle cx="8" cy="8" r="6.8" />
      <path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" />
    </>
  )
};

// Whether a time is live, scheduled or cancelled. `label` is what screen readers say, for other languages.
const ServiceMark = forwardRef(function ServiceMark({ status = "live", label = status, className, ...rest }, ref) {
  return (
    <svg
      ref={ref}
      className={cx("ts-service-mark", `ts-service-mark--${status}`, className)}
      viewBox="0 0 16 16"
      role="img"
      aria-label={label}
      {...rest}
    >
      {drawings[status]}
    </svg>
  );
});

export default ServiceMark;
