import { forwardRef } from "react";
import { across, markProps, Popup } from "../charts/chart";
import arrowKeys from "../charts/plain/arrowKeys";
import { isGap } from "../charts/plain/scales";
import { barColors, cx } from "../shared";

const percent = (load) => `${Math.round(load)}%`;

// The cars of a train, front first. Each has a `number`, and optionally a `load` from 0 to 100 and a `name`, such as "Cab
// car".
const Consist = forwardRef(function Consist(
  { cars = [], describe = percent, color, textColor, className, style, ...rest },
  ref
) {
  return (
    <ol
      ref={ref}
      className={cx("ts-consist", className)}
      style={{ ...barColors(color, textColor), ...style }}
      onKeyDown={arrowKeys}
      {...rest}
    >
      {cars.map((car, i) => {
        const hasLoad = !isGap(car.load);
        return (
          <li key={i} {...markProps(i === 0, { "--ts-x": across(i, cars.length), "--ts-value": car.load ?? 0 })}>
            <span aria-hidden="true">{car.number}</span>
            <Popup value={hasLoad ? describe(car.load, car) : car.number} notes={[hasLoad && car.number, car.name]} />
          </li>
        );
      })}
    </ol>
  );
});

export default Consist;
