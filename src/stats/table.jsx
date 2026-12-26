import { forwardRef } from "react";
import { cx } from "../shared";

// An ordinary <table> that scrolls sideways when it doesn't fit. Cells with numbers get the class `ts-table__number`.
const Table = forwardRef(function Table({ className, ...rest }, ref) {
  return (
    <div className="ts-table-scroll">
      <table ref={ref} className={cx("ts-table", className)} {...rest} />
    </div>
  );
});

export default Table;
