import { forwardRef } from "react";
import { number } from "../shared";
import Chart, { across, markProps, Popup, Ramp } from "./chart";
import arrowKeys from "./plain/arrowKeys";
import { extent, isGap, tickIndexes } from "./plain/scales";

// A real table, colored by value. `columns` are labels, or `{ label, name, tick }` to choose which ones are shown.
const Heatmap = forwardRef(function Heatmap(
  { columns = [], rows = [], scale, format = number, describe = format, ...rest },
  ref
) {
  const heads = columns.map((column) => (typeof column === "object" ? column : { label: column }));
  const labeled = tickIndexes(heads);
  const [, highest] = extent(...rows.map((row) => row.values));
  const longest = Math.max(1, ...rows.map((row) => String(row.label).length));
  const starts = rows.map((row) => row.values.findIndex((value) => !isGap(value)));
  const firstRow = starts.findIndex((x) => x >= 0);
  return (
    <Chart ref={ref} format={format} {...rest}>
      <table
        className="ts-heatmap"
        style={{ "--ts-max": highest || 1, "--ts-label-width": `${longest + 1}ch` }}
        onKeyDown={arrowKeys}
      >
        <colgroup>
          <col />
        </colgroup>
        <thead>
          <tr>
            <td colSpan={1 + (labeled[0] ?? 0)} />
            {labeled.map((at, i) => (
              <th key={at} scope="colgroup" colSpan={(labeled[i + 1] ?? heads.length) - at}>
                {heads[at].label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, y) => (
            <tr key={y}>
              <th scope="row">{row.label}</th>
              {row.values.map((value, x) => {
                if (isGap(value)) return <td key={x} />;
                const isFirst = y === firstRow && x === starts[y];
                return (
                  <td key={x} {...markProps(isFirst, { "--ts-x": across(x, row.values.length), "--ts-value": value })}>
                    <Popup
                      value={describe(value, heads[x], row)}
                      notes={[[row.name ?? row.label, heads[x]?.name ?? heads[x]?.label].filter(Boolean).join(", ")]}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {scale ? <Ramp from={scale[0]} to={scale[1]} /> : null}
    </Chart>
  );
});

export default Heatmap;
