import { forwardRef } from "react";
import { barColors, number } from "../shared";
import Chart, { markProps, Popup } from "./chart";
import arrowKeys from "./plain/arrowKeys";
import { extent } from "./plain/scales";

// Compares things that each have their own color, such as lines. An item has a `value`, or a list of `values` that are
// stacked in lighter and darker versions of its color and named by `series`.
const BarChart = forwardRef(function BarChart({ data = [], series, format = number, describe = format, ...rest }, ref) {
  const rows = data.map((item) => {
    const values = item.values ?? [item.value ?? 0];
    return { ...item, values, total: values.reduce((sum, value) => sum + value, 0) };
  });
  const [, highest] = extent(rows.map((row) => row.total));
  const longest = Math.max(1, ...rows.map((row) => format(row.total).length));
  return (
    <Chart ref={ref} format={format} {...rest}>
      <ul
        className="ts-bars"
        style={{ "--ts-max": highest || 1, "--ts-value-width": `${longest}ch` }}
        onKeyDown={arrowKeys}
      >
        {rows.map((row, i) => (
          <li
            key={i}
            {...markProps(i === 0, {
              ...barColors(row.color, row.textColor),
              "--ts-value": row.total,
              "--ts-x": highest ? +((row.total / highest) * 100).toFixed(2) : 0
            })}
          >
            <span className="ts-bars__label">{row.label}</span>
            <span className="ts-bars__track">
              {row.values.map((value, n) => (
                <span key={n} className="ts-bars__bar" style={{ "--ts-value": value }} />
              ))}
              <span className="ts-bars__value" aria-hidden="true">
                {format(row.total)}
              </span>
              <Popup
                value={describe(row.total, row)}
                notes={series ? row.values.map((value, n) => `${series[n]}: ${format(value)}`) : [row.name]}
              />
            </span>
          </li>
        ))}
      </ul>
      {series ? (
        <p className="ts-chart__legend">
          {series.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </p>
      ) : null}
    </Chart>
  );
});

export default BarChart;
