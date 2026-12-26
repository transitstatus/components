export const cx = (...names) => names.filter(Boolean).join(" ");

// `color` and `textColor` do the same thing on every component that takes them
export const barColors = (color, textColor) => ({ "--ts-bar-bg": color, "--ts-bar-fg": textColor });

// how numbers are written, unless a component is given its own `format`
export const number = (value) => value.toLocaleString();

// Button, BarButton and ListRow can each be a link or a button. `as` wins (a router's Link, for example), then `href`
// makes a link, and anything else is a real <button>.
export const linkOrButton = ({ as, disabled, ...props }) => {
  const Element = as ?? (props.href === undefined ? "button" : "a");
  if (Element === "button") return [Element, { ...props, type: props.type ?? "button", disabled }];

  // links can't be disabled, so this takes it out of the tab order and the stylesheet blocks clicks
  return [Element, disabled ? { ...props, "aria-disabled": true, tabIndex: -1 } : props];
};
