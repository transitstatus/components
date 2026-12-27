import { useMemo, useState } from "react";
import {
  BarChart,
  CalendarHeatmap,
  ColumnChart,
  Field,
  GridChart,
  Heatmap,
  LaneChart,
  LineChart,
  Select,
  WaitStrip
} from "../../src/index.js";
import {
  change,
  delays,
  dollars,
  hours,
  hoursOnTrains,
  leases,
  lines,
  months,
  recorder,
  rent,
  trainsPerHour,
  users,
  waits
} from "../data.js";
import { colorProps, Doc, Example } from "../docs.jsx";

const height = ["number", "The height of the plot in pixels."];
const format = ["(value) => string", "How numbers are written. With thousands separators by default."];
const empty = ["string", "Shown where there is no value. A dash by default."];
const label = ["string", "What screen readers call the chart. The title by default."];

const Charts = () => {
  const [lease, setLease] = useState(12);
  const prices = useMemo(() => rent(lease), [lease]);

  return (
    <>
      <Doc
        name="Every chart"
        about="All charts have the same header, and show the value of what is being pointed at in the same way."
        props={{
          title: ["ReactNode", "The large text on the left of the header. Without any text there is no header."],
          overline: ["ReactNode", "A smaller line above the title."],
          value: ["ReactNode", "The large text on the right. Numbers are written with `format`."],
          note: ["ReactNode", "A smaller line under the value."],
          readout: ['"popup" | "header"', "Where the value of what is being pointed at goes. `popup` by default, except for `LaneChart`."],
          ...colorProps
        }}
      >
        <Example title="Full header">
          <ColumnChart
            overline="Metra"
            title="Trips per month"
            value={8947}
            note="in 2026 so far"
            data={months}
            color="#005195"
          />
        </Example>
        <Example title="Value in the header" about="Point at a column, and the header shows it instead of a popup.">
          <ColumnChart
            title="Trips per month"
            value={8947}
            note="in 2026 so far"
            data={months}
            readout="header"
            color="#005195"
          />
        </Example>
        <Example title="Without a header" about="Give it an `aria-label` instead.">
          <ColumnChart data={months} aria-label="Trips per month" color="#005195" />
        </Example>
        <Example title="Without a color">
          <ColumnChart title="Trips per month" data={months} />
        </Example>
      </Doc>

      <Doc
        name="ColumnChart"
        about="Totals over time, such as trips per month."
        also="Every chart"
        props={{
          data: [
            "{ label, value, name, partial, tick }[]",
            "`name` is for the popup, if it should say more than the label. `partial` marks a period that isn't over yet. If any have a `tick`, only their labels are shown."
          ],
          peak: ["boolean", "Writes the number above the highest column. On by default."],
          height,
          format,
          describe: ["(value, item) => ReactNode", "The first line of the popup. `format` by default."],
          empty
        }}
      >
        <Example title="Period that isn't over" about="The last column is darker, because the month isn't complete.">
          <ColumnChart
            title="Trips per month"
            data={[
              { label: "Sep", value: 842 },
              { label: "Oct", value: 760 },
              { label: "Nov", value: 915 },
              { label: "Dec", value: 683, partial: true }
            ]}
            color="#005195"
          />
        </Example>
        <Example title="Without the highest number">
          <ColumnChart title="Trips per month" data={months} peak={false} color="#005195" />
        </Example>
        <Example title="Units and gaps">
          <ColumnChart
            title="Miles per day"
            data={[
              { label: "Mon", value: 86 },
              { label: "Tue", value: null },
              { label: "Wed", value: 172 },
              { label: "Thu", value: 43 },
              { label: "Fri", value: null },
              { label: "Sat", value: 284 }
            ]}
            describe={(miles) => `${miles} miles`}
            empty="No trips"
            color="#29c233"
            textColor="#000"
          />
        </Example>
        <Example title="Smaller">
          <ColumnChart title="Users per day" data={users.slice(-30)} height={60} color="#522398" />
        </Example>
      </Doc>

      <Doc
        name="LineChart"
        about="A longer or denser series, such as users per day."
        also="Every chart"
        props={{
          data: ["{ label, value, name, tick }[]", "The points, oldest first. A `value` of `null` is a gap."],
          fit: ["boolean", "Starts the scale near the lowest value instead of at 0."],
          join: ["boolean", "Connects the points on both sides of a gap."],
          past: ["number[][]", "Older versions of the same line, oldest first, drawn thin behind it."],
          peak: ["boolean", "Writes the number next to the highest point. On by default."],
          marked: ["number", "The index of the point that is marked while nobody is pointing. The last one by default."],
          height,
          format,
          describe: ["(value, item) => string", "The first line of the popup. `format` by default."],
          empty,
          label
        }}
      >
        <Example title="From 0">
          <LineChart title="Users per day" value={users.at(-1).value} note="today" data={users} color="#005195" />
        </Example>
        <Example title="Near the lowest value" about="With `fit`, small changes are easier to see.">
          <LineChart title="Users per day" value={users.at(-1).value} note="today" data={users} fit color="#005195" />
        </Example>
        <Example title="Gaps">
          <LineChart
            title="Speed"
            data={[
              { label: "11:40", value: 42 },
              { label: "11:41", value: 55 },
              { label: "11:42", value: null },
              { label: "11:43", value: 61 },
              { label: "11:44", value: 38 },
              { label: "11:45", value: 20 }
            ]}
            describe={(speed) => `${speed} mph`}
            empty="No signal"
            color="#c60c30"
          />
        </Example>
        <Example title="Connected gaps">
          <LineChart
            title="Speed"
            data={[
              { label: "11:40", value: 42 },
              { label: "11:41", value: 55 },
              { label: "11:42", value: null },
              { label: "11:43", value: 61 },
              { label: "11:44", value: 38 },
              { label: "11:45", value: 20 }
            ]}
            join
            describe={(speed) => `${speed} mph`}
            empty="No signal"
            color="#c60c30"
          />
        </Example>
        <Example title="Older versions" about="Two earlier predictions behind the current one.">
          <LineChart
            title="Predicted delay"
            data={[
              { label: "Aurora", value: 2 },
              { label: "Lisle", value: 4 },
              { label: "Cicero", value: 9 },
              { label: "Chicago", value: 7 }
            ]}
            past={[
              [0, 0, 1, 0],
              [2, 3, 5, 4]
            ]}
            describe={(minutes) => `${minutes} min late`}
            color="#29c233"
            textColor="#000"
          />
        </Example>
        <Example title="Marked point">
          <LineChart
            title="Users per day"
            value={users[59].value}
            note={users[59].label}
            data={users}
            marked={59}
            peak={false}
            color="#522398"
          />
        </Example>
      </Doc>

      <Doc
        name="BarChart"
        about="Compares things that have their own colors, such as lines."
        also="Every chart"
        props={{
          data: [
            "{ label, value, values, color, name }[]",
            "The bars. `values` instead of `value` stacks up to three parts. `name` is added to the popup if there is no `series`."
          ],
          series: ["string[]", "What the `values` are, for the legend and the popup."],
          format,
          describe: ["(total, item) => ReactNode", "The first line of the popup. The total by default."]
        }}
      >
        <Example title="One value each">
          <BarChart
            title="Trains running"
            data={[
              { label: "Red", value: 46, color: "#c60c30" },
              { label: "Blue", value: 52, color: "#00a1de" },
              { label: "Brown", value: 24, color: "#62361b" }
            ]}
          />
        </Example>
        <Example title="Stacked">
          <BarChart
            title="Trains running"
            value={172}
            note="as of 11:43 AM"
            data={lines}
            series={["On time", "5+ minutes late"]}
            describe={(total) => `${total} trains`}
            color="#2166b1"
          />
        </Example>
        <Example title="Formatted">
          <BarChart
            title="On time"
            data={[
              { label: "Hiawatha", value: 91, name: "in December", color: "#005195" },
              { label: "Lincoln Service", value: 78, name: "in December", color: "#005195" }
            ]}
            format={(value) => `${value}%`}
            color="#005195"
          />
        </Example>
      </Doc>

      <Doc
        name="Heatmap"
        about="Patterns in two directions, such as the hour and the day of the week. Higher values are brighter."
        also="Every chart"
        props={{
          columns: ["string[] | { label, name, tick }[]", "What is across. If any have a `tick`, only their labels are shown."],
          rows: ["{ label, name, values }[]", "What is down, with one value for every column. `null` leaves a cell out."],
          scale: ["[string, string]", "Words for the two ends of the color scale, dimmest first."],
          format,
          describe: ["(value, column, row) => ReactNode", "The first line of the popup. `format` by default."]
        }}
      >
        <Example title="With a scale">
          <Heatmap
            title="Trains per hour"
            value={17}
            note="at the busiest"
            columns={hours}
            rows={trainsPerHour}
            scale={["Fewer", "More"]}
            describe={(trains) => `${trains} trains`}
            color="#00a1de"
          />
        </Example>
        <Example title="Gaps" about="There are no trains at 6 AM, or late on Sunday.">
          <Heatmap
            title="Minutes late"
            columns={["6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"]}
            rows={[
              { label: "Sat", name: "Saturday", values: [null, 2, 4, 6, 5, 3] },
              { label: "Sun", name: "Sunday", values: [null, 1, 3, 3, 2, null] }
            ]}
            describe={(minutes) => `${minutes} min late`}
            color="#c60c30"
          />
        </Example>
      </Doc>

      <Doc
        name="CalendarHeatmap"
        about="A year with one square per day. On narrow screens the two halves of the year are below each other."
        also="Every chart"
        props={{
          year: ["number", "Which year."],
          data: ['{ "2026-08-14": 3 }', "A value for each day that has one."],
          locale: ["string", "For the names of months and days. The browser's language by default."],
          format,
          describe: ["(value) => ReactNode", "The first line of the popup. Days without a value are 0."]
        }}
      >
        <Example title="A year of trips" wide>
          <CalendarHeatmap
            title="Days on a train"
            value={Object.keys(hoursOnTrains).length}
            note="in 2026"
            year={2026}
            data={hoursOnTrains}
            describe={(hours) => (hours ? `${hours} hours` : "No trips")}
            color="#005195"
          />
        </Example>
        <Example title="Another language" wide>
          <CalendarHeatmap
            title="Tage im Zug"
            year={2025}
            data={{ "2025-03-07": 2, "2025-03-08": 5, "2025-06-20": 9, "2025-06-21": 4, "2025-10-03": 7 }}
            locale="de"
            describe={(hours) => (hours ? `${hours} Stunden` : "Keine Fahrt")}
            color="#29c233"
            textColor="#000"
          />
        </Example>
      </Doc>

      <Doc
        name="WaitStrip"
        about="The time between trains. Every block is the wait from one train to the next, as wide as it was long."
        also="Every chart"
        props={{
          rows: ["{ label, times }[]", "When each train came, in order, as dates or timestamps."],
          long: ["number", "Waits of this many minutes or more stand out and get their number written on them."],
          describe: ["(minutes) => ReactNode", "The first line of the popup, such as 7 min."],
          formatTime: ["(time) => string", "How the times are written."]
        }}
      >
        <Example title="Long waits stand out">
          <WaitStrip
            title="Waits at Logan Square"
            value="17 min"
            note="longest today"
            rows={waits}
            long={12}
            color="#00a1de"
          />
        </Example>
        <Example title="Plain, 24-hour times">
          <WaitStrip
            title="Waits at Logan Square"
            rows={waits.slice(0, 1)}
            describe={(minutes) => `${minutes} minutes`}
            formatTime={(time) => new Date(time).toLocaleTimeString("en-GB", { timeStyle: "short" })}
            color="#00a1de"
          />
        </Example>
      </Doc>

      <Doc
        name="LaneChart"
        about="Several recordings of the same time, such as an event recorder. Pointing at a moment shows the first lane in the header, and every lane's value next to its name."
        also="Every chart"
        props={{
          lanes: [
            "{ label, values, min, max, range, format }[]",
            "The lanes, with equally many values. `min` is 0 by default and `max` the highest value, rounded up. `range` is written after the label instead of those two."
          ],
          name: ["(index) => string", "What a moment is called, usually its time."],
          ticks: ["{ at, label }[]", "The labels along the bottom. `at` is an index into the values."],
          marked: ["number", "The index of the moment that is marked while nobody is pointing. The last one by default."],
          height: ["number", "The height of each lane in pixels."],
          label
        }}
      >
        <Example title="Event recorder" about="Four lanes with 4,800 values each." wide>
          <LaneChart
            title="Event recorder"
            value={recorder.value}
            note="top speed"
            lanes={recorder.lanes}
            name={recorder.name}
            ticks={recorder.ticks}
            marked={recorder.marked}
            color="#005195"
          />
        </Example>
        <Example title="With a popup">
          <LaneChart
            title="Event recorder"
            lanes={recorder.lanes.slice(0, 2)}
            name={recorder.name}
            ticks={recorder.ticks}
            readout="popup"
            color="#c60c30"
          />
        </Example>
        <Example title="Taller, few values">
          <LaneChart
            title="Last five stops"
            lanes={[
              { label: "Minutes late", values: [0, 2, 5, 4, 3] },
              { label: "Load", values: [20, 45, 80, 95, 60], max: 100, format: (load) => `${load}%` }
            ]}
            name={(i) => `Stop ${i + 1}`}
            height={80}
            color="#29c233"
            textColor="#000"
          />
        </Example>
      </Doc>

      <Doc
        name="GridChart"
        about="Thousands of values at once, colored like a `Heatmap`."
        also="Every chart"
        props={{
          columns: ["{ label, name, tick }[]", "What is across."],
          rows: ["{ label, name, tick, values }[]", "What is down, with one value for every column. `null` is a gap."],
          invert: ["boolean", "Makes the lowest value the brightest, for prices and delays."],
          history: [
            "boolean | ({ first, last }) => string",
            "Draws the column being pointed at as a line below. A function can add a note about it."
          ],
          scale: ["[string, string]", "Words for the two ends of the color scale, dimmest first."],
          hint: ["string", "A few words on how to read it."],
          corner: ["boolean", "Moves the hint and the scale to the top right on wide screens, for data that is empty there."],
          marked: ["[number, number]", "The column and row that are marked while nobody is pointing. The brightest one by default."],
          height,
          format,
          describe: ["(value, column, row) => string", "The first line of the popup. `format` by default."],
          empty,
          label
        }}
      >
        <Example title="Default" about="60 days of 24 hours each." wide>
          <GridChart
            title="Average delay"
            columns={delays.columns}
            rows={delays.rows}
            scale={["On time", "Late"]}
            describe={(minutes) => `${minutes} min late`}
            height={200}
            color="#c60c30"
          />
        </Example>
        <Example
          title="Prices with a history"
          about="The price of moving in on each date, on every day it was checked. The lowest is the brightest."
          wide
        >
          <Field label="Lease">
            <Select value={lease} onChange={(event) => setLease(Number(event.target.value))}>
              {leases.map((months) => (
                <option key={months} value={months}>
                  {months} months
                </option>
              ))}
            </Select>
          </Field>
          <GridChart
            title="Rent as a grid"
            value={prices.lowest}
            note="lowest today"
            columns={prices.columns}
            rows={prices.rows}
            invert
            history={change}
            scale={["Pricier", "Cheaper"]}
            hint={"Across: move-in date\nDown: day checked"}
            corner
            format={dollars}
            empty="No price"
            color="#29c233"
            textColor="#000"
          />
        </Example>
        <Example
          title="The same prices as lines"
          about="A `LineChart` with today's prices in front and those of the 89 days before in `past`."
          wide
        >
          <LineChart
            title="Rent as lines"
            value={prices.lowest}
            note="lowest today"
            data={prices.latest}
            past={prices.past}
            fit
            join
            peak={false}
            format={dollars}
            empty="No price"
            color="#29c233"
            textColor="#000"
          />
        </Example>
      </Doc>
    </>
  );
};

export default Charts;
