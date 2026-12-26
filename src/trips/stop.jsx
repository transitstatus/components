import { forwardRef } from "react";
import ListRow from "../rows/listRow";
import { cx } from "../shared";

// A ListRow in a StopTimeline. `train` puts the train on its way to this stop, or at it with "here". `more` is for a row
// that stands in for several stops. `className` and `style` go on the <li>, everything else on the ListRow.
const Stop = forwardRef(function Stop({ passed, train, more, className, style, ...rest }, ref) {
  return (
    <li
      className={cx(
        "ts-stop",
        passed && "ts-stop--passed",
        train === "here" && "ts-stop--here",
        more && "ts-stop--more",
        className
      )}
      style={style}
      aria-current={train ? "location" : undefined}
    >
      {train ? <span className="ts-stop__train" /> : null}
      <ListRow ref={ref} dimmed={passed} {...rest} />
    </li>
  );
});

export default Stop;
