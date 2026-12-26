import { forwardRef } from "react";
import Chart, { usePlainChart } from "./chart";
import drawGridChart from "./plain/gridChart";

// Thousands of values at once, colored like a Heatmap. With `history`, pointing at a cell also draws its whole column as a
// line underneath.
const GridChart = forwardRef(function GridChart(
  { columns, rows, invert, marked, history, scale, hint, corner, format, describe, empty, label, ...rest },
  ref
) {
  const plot = usePlainChart(drawGridChart, {
    columns,
    rows,
    invert,
    marked,
    history,
    scale,
    hint,
    corner,
    format,
    describe,
    empty,
    label
  });
  return (
    <Chart ref={ref} format={format} {...rest}>
      <div ref={plot} />
    </Chart>
  );
});

export default GridChart;
