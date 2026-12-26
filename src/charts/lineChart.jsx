import { forwardRef } from "react";
import Chart, { usePlainChart } from "./chart";
import drawLineChart from "./plain/lineChart";

// A line over time. Each item is `{ label, value }`, with an optional `name` for the popup. `past` has older versions of the
// same line, drawn thin behind it.
const LineChart = forwardRef(function LineChart(
  { data, past, fit, join, peak, marked, format, describe, empty, label, ...rest },
  ref
) {
  const plot = usePlainChart(drawLineChart, { data, past, fit, join, peak, marked, format, describe, empty, label });
  return (
    <Chart ref={ref} format={format} {...rest}>
      <div ref={plot} />
    </Chart>
  );
});

export default LineChart;
