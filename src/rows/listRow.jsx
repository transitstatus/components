import { forwardRef } from "react";
import { barColors, cx, linkOrButton } from "../shared";

// Title on the left, value on the right. A link with `href` or `as`, a button with `onClick`, otherwise plain content.
// Everything inside is a <span> because a <button> can't contain headings or paragraphs.
const ListRow = forwardRef(function ListRow(
  { title, overline, value, note, dimmed, struck, color, textColor, className, style, children, ...rest },
  ref
) {
  const isInteractive = rest.as || rest.href !== undefined || rest.onClick;
  const [Element, props] = isInteractive ? linkOrButton(rest) : ["div", rest];
  return (
    <Element
      ref={ref}
      className={cx(
        "ts-list-row",
        dimmed && "ts-list-row--dimmed",
        struck && "ts-list-row--struck",
        className
      )}
      style={{ ...barColors(color, textColor), ...style }}
      {...props}
    >
      <span className="ts-list-row__main">
        {overline ? <span className="ts-list-row__overline">{overline}</span> : null}
        {title ? <span className="ts-list-row__title">{title}</span> : null}
        {children}
      </span>
      {value || note ? (
        <span className="ts-list-row__end">
          {value ? <span className="ts-list-row__value">{value}</span> : null}
          {note ? <span className="ts-list-row__note">{note}</span> : null}
        </span>
      ) : null}
    </Element>
  );
});

export default ListRow;
