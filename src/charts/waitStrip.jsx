import { forwardRef, Fragment } from "react";
import { cx } from "../shared";
import Chart, { Axis, markProps, Popup } from "./chart";
import arrowKeys from "./plain/arrowKeys";
import { extent } from "./plain/scales";

const clock = (time) => new Date(time).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

// The time between trains. Each row has the `times` they came, as dates or timestamps, and every block is the wait from
// one to the next. Waits of `long` minutes or more stand out.
const WaitStrip = forwardRef(function WaitStrip(
  { rows = [], long = Infinity, describe = (minutes) => `${minutes} min`, formatTime = clock, ...rest },
  ref
) {
  const strips = rows.map((row) => ({ ...row, times: row.times.map(Number) }));
  const [start, end] = extent(...strips.map((strip) => strip.times));
  const span = end - start || 1;
  const share = (time) => +((time / span) * 100).toFixed(3);
  const firstRow = strips.findIndex(({ times }) => times.length > 1);
  return (
    <Chart ref={ref} {...rest}>
      <div className="ts-waits" onKeyDown={arrowKeys}>
        {strips.map(({ label, times }, row) => (
          <Fragment key={row}>
            <p className="ts-waits__label">{label}</p>
            <ol
              className="ts-waits__strip"
              style={{ paddingLeft: `${share(times[0] - start)}%`, paddingRight: `${share(end - times.at(-1))}%` }}
            >
              {times.slice(1).map((time, i) => {
                const minutes = Math.round((time - times[i]) / 60000);
                const width = share(time - times[i]);
                const before = share(times[i] - start);
                const isLong = minutes >= long;
                return (
                  <li
                    key={i}
                    {...markProps(row === firstRow && i === 0, {
                      "--ts-value": width,
                      "--ts-x": width < 100 ? +((before / (100 - width)) * 100).toFixed(2) : 50
                    })}
                    className={cx("ts-mark", isLong && "ts-waits__long")}
                  >
                    {isLong && width >= 5 ? <span aria-hidden="true">{minutes}</span> : null}
                    <Popup value={describe(minutes)} notes={[`${formatTime(times[i])} – ${formatTime(time)}`]} />
                  </li>
                );
              })}
            </ol>
          </Fragment>
        ))}
        <Axis
          labels={strips.length ? [0, 25, 50, 75, 100].map((at) => [at, formatTime(start + (span * at) / 100)]) : []}
        />
      </div>
    </Chart>
  );
});

export default WaitStrip;
