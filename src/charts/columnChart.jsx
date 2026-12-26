import { forwardRef } from "react";
import { cx, number } from "../shared";
import Chart, { across, markProps, Popup, Scale } from "./chart";
import arrowKeys from "./plain/arrowKeys";
import { extent, isGap, niceTicks, tickIndexes } from "./plain/scales";

// Totals over time. Each item is `{ label, value }`, with an optional `name` if the popup should say more than the label,
// and `partial` for a period that isn't over yet.
const ColumnChart = forwardRef(function ColumnChart(
  { data = [], peak = true, format = number, describe = format, empty = "–", ...rest },
  ref
) {
  const values = data.map((item) => item.value ?? 0);
  const [, highest] = extent(values);
  const ticks = niceTicks(0, highest);
  const labeled = tickIndexes(data);
  const highestAt = peak && highest > 0 ? values.indexOf(highest) : -1;
  return (
    <Chart ref={ref} format={format} {...rest}>
      <div className="ts-chart__plot">
        <Scale ticks={ticks} format={format} />
        <ol className="ts-columns" style={{ "--ts-max": ticks.at(-1) }} onKeyDown={arrowKeys}>
          {data.map((item, i) => {
            const mark = markProps(i === 0, { "--ts-x": across(i, data.length), "--ts-value": values[i] });
            return (
              <li key={i} {...mark} className={cx(mark.className, item.partial && "ts-columns__partial")}>
                {i === highestAt ? (
                  <b className="ts-columns__peak" aria-hidden="true">
                    {format(highest)}
                  </b>
                ) : null}
                <span className="ts-columns__label" aria-hidden="true">
                  {labeled.includes(i) ? item.label : null}
                </span>
                <Popup
                  value={isGap(item.value) ? empty : describe(item.value, item)}
                  notes={[item.name ?? item.label]}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </Chart>
  );
});

export default ColumnChart;
