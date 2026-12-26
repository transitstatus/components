import { forwardRef } from "react";
import ListRow from "../rows/listRow";

// A ListRow for one destination, with the next few `trains` as `{ value, note }`: the minutes, and the time below them.
// `value` and `note` are for when there are none.
const NextTrains = forwardRef(function NextTrains({ trains = [], value, note, ...rest }, ref) {
  if (!trains.length) return <ListRow ref={ref} value={value} note={note} {...rest} />;
  return (
    <ListRow
      ref={ref}
      value={
        <span className="ts-next-trains">
          {trains.map((train, i) => (
            <span key={i}>
              <b>{train.value}</b>
              {train.note ? <span className="ts-list-row__note">{train.note}</span> : null}
            </span>
          ))}
        </span>
      }
      {...rest}
    />
  );
});

export default NextTrains;
