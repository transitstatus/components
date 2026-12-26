import { forwardRef } from "react";
import { extent } from "../charts/plain/scales";
import ListRow from "../rows/listRow";
import { barColors, cx, number } from "../shared";

// ListRows whose background doubles as a bar, highest first. The items take the same props as a ListRow, but `value` has to
// be a number. The longest bar is the highest value, or `max`.
const RankedList = forwardRef(function RankedList(
  {
    items = [],
    max = extent(items.map((item) => item.value))[1],
    format = number,
    color,
    textColor,
    className,
    style,
    ...rest
  },
  ref
) {
  return (
    <ol
      ref={ref}
      className={cx("ts-ranked-list", className)}
      style={{ ...barColors(color, textColor), ...style }}
      {...rest}
    >
      {items.map(({ value, style, ...item }, i) => (
        <li key={i}>
          <ListRow
            {...item}
            value={format(value)}
            style={{ "--ts-value": +((value / (max || 1)) * 100).toFixed(2), ...style }}
          />
        </li>
      ))}
    </ol>
  );
});

export default RankedList;
