import { forwardRef } from "react";
import { number } from "../shared";
import Chart, { markProps, Popup } from "./chart";
import arrowKeys from "./plain/arrowKeys";
import { extent } from "./plain/scales";

const DAY = 24 * 60 * 60 * 1000;
const HALF = 27; // weeks in each half of the year, which are stacked when there's no room for all of it

// A year with one square per day. `data` has a value for each date that has one, such as `{ "2026-08-14": 3 }`.
const CalendarHeatmap = forwardRef(function CalendarHeatmap(
  { year, data = {}, format = number, describe = format, locale, ...rest },
  ref
) {
  const start = Date.UTC(year, 0, 1);
  const count = (Date.UTC(year + 1, 0, 1) - start) / DAY;
  const offset = new Date(start).getUTCDay();
  const [, highest] = extent(Object.values(data));

  const writer = (options) => {
    const dates = new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options });
    return (time) => dates.format(time);
  };
  const month = writer({ month: "short" });
  const weekday = writer({ weekday: "short" });
  const full = writer({ weekday: "short", month: "short", day: "numeric" });
  const place = (week) => ({ "--ts-half": Math.floor(week / HALF), "--ts-week": week % HALF });

  return (
    <Chart ref={ref} format={format} {...rest}>
      <ol
        className="ts-calendar"
        style={{ "--ts-max": highest || 1, "--ts-weeks": Math.ceil((offset + count) / 7) }}
        onKeyDown={arrowKeys}
      >
        {Array.from({ length: 12 }, (_, i) => {
          const first = Date.UTC(year, i, 1);
          return (
            <li
              key={`month ${i}`}
              className="ts-calendar__month"
              aria-hidden="true"
              style={place(Math.ceil(((first - start) / DAY + offset) / 7))}
            >
              {month(first)}
            </li>
          );
        })}
        {[0, 1].flatMap((half) =>
          [1, 3, 5].map((day) => (
            <li
              key={`day ${half} ${day}`}
              className={half ? "ts-calendar__day ts-calendar__day--second" : "ts-calendar__day"}
              aria-hidden="true"
              style={{ "--ts-half": half, "--ts-day": day }}
            >
              {weekday(Date.UTC(2026, 1, 1 + day)) /* February 1, 2026 was a Sunday */}
            </li>
          ))
        )}
        {Array.from({ length: count }, (_, i) => {
          const time = start + i * DAY;
          const value = data[new Date(time).toISOString().slice(0, 10)] ?? 0;
          const day = (i + offset) % 7;
          return (
            <li
              key={i}
              {...markProps(i === 0, {
                ...place(Math.floor((i + offset) / 7)),
                "--ts-day": day,
                "--ts-value": value
              })}
            >
              <Popup value={describe(value)} notes={[full(time)]} below={day < 3} />
            </li>
          );
        })}
      </ol>
    </Chart>
  );
});

export default CalendarHeatmap;
