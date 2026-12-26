import { forwardRef, useEffect, useLayoutEffect, useRef } from "react";
import ListRow from "../rows/listRow";
import { barColors, cx, number } from "../shared";

// What every chart has: a ListRow as its header, with the plot under it. Not exported, the charts are.
const Chart = forwardRef(function Chart(
  {
    title,
    overline,
    value,
    note,
    format = number,
    color,
    textColor,
    readout,
    height,
    className,
    style,
    children,
    ...rest
  },
  ref
) {
  return (
    <figure
      ref={ref}
      className={cx("ts-chart", readout === "header" && "ts-chart--readout-header", className)}
      style={{ ...barColors(color, textColor), "--ts-chart-height": height && `${height}px`, ...style }}
      {...rest}
    >
      {title || overline || value || note ? (
        <ListRow
          as="figcaption"
          title={title}
          overline={overline}
          value={typeof value === "number" ? format(value) : value}
          note={note}
        />
      ) : null}
      {children}
    </figure>
  );
});

export default Chart;

// Shows a value next to what is being pointed at. It's always in the page, so it needs no JavaScript and screen readers
// can read it.
export const Popup = ({ value, notes = [], below }) => (
  <span className={cx("ts-popup", below && "ts-popup--below")}>
    <b>{value}</b>
    {notes.filter(Boolean).map((note, i) => (
      <span key={i}>{note}</span>
    ))}
  </span>
);

// The attributes of something you can point at. Tab stops at the first one, and arrowKeys moves on from there.
export const markProps = (isFirst, vars) => ({ className: "ts-mark", tabIndex: isFirst ? 0 : -1, style: vars });

// where a mark is among its neighbors, from 0 to 100
export const across = (index, count) => (count > 1 ? +((index / (count - 1)) * 100).toFixed(2) : 50);

export const Scale = ({ ticks, format }) => (
  <div className="ts-chart__scale" aria-hidden="true">
    {[...ticks].reverse().map((tick) => (
      <span key={tick}>
        <span>{format(tick)}</span>
      </span>
    ))}
  </div>
);

export const Axis = ({ labels }) => (
  <div className="ts-chart__axis" aria-hidden="true">
    {labels.map(([at, label]) => (
      <span key={at} style={{ "--ts-at": at }}>
        {label}
      </span>
    ))}
  </div>
);

export const Ramp = ({ from, to }) => (
  <p className="ts-chart__ramp">
    <span>{from}</span>
    <i />
    <span>{to}</span>
  </p>
);

// before the first paint, so the page doesn't jump. There is no layout on a server, where React would warn about it.
const useBeforePaint = typeof document === "undefined" ? useEffect : useLayoutEffect;

// Runs one of the charts in ./plain in the element that gets the returned ref, and passes new options on to it.
export const usePlainChart = (draw, options) => {
  const element = useRef(null);
  const chart = useRef(null);

  useBeforePaint(() => {
    if (chart.current) chart.current.update(options);
    else chart.current = draw(element.current, options);
  }, Object.values(options));

  useBeforePaint(
    () => () => {
      chart.current.destroy();
      chart.current = null;
    },
    []
  );

  return element;
};
