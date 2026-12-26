import { forwardRef } from "react";
import Chart, { usePlainChart } from "./chart";
import drawLaneChart from "./plain/laneChart";

// Several measurements over the same time, such as an event recorder. Pointing at a moment shows it in the header, and
// every lane's own value beside its name.
const LaneChart = forwardRef(function LaneChart({ lanes, name, ticks, marked, label, ...rest }, ref) {
  const plot = usePlainChart(drawLaneChart, { lanes, name, ticks, marked, label });
  return (
    <Chart ref={ref} readout="header" {...rest}>
      <div ref={plot} />
    </Chart>
  );
});

export default LaneChart;
