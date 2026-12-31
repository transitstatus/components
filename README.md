# transitstatus-components

All the styling is in one stylesheet. The React components are thin wrappers that put its classes on ordinary HTML elements, so projects without React can use the classes directly.

## Demo Site

[Link](https://components.transitstat.us)

## Installation

```bash
npm i transitstatus-components
```

## Set up the page

The stylesheet only affects elements with a `ts-` class, so the page has to load the font and remove the body margin itself:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800&display=swap"
  rel="stylesheet"
/>
<style>
  body {
    margin: 0;
  }
</style>
```

## Use it with React

Works with React 18 and 19, and with Preact through `@preact/preset-vite`. Types are included.

```jsx
import "transitstatus-components/styles.css";
import { BarButton, ListRow, Page, PageHeader, SectionHeader, Stack } from "transitstatus-components";

const Station = () => (
  <Page>
    <PageHeader title="Metra Train Tracker" />
    <Stack narrow>
      <SectionHeader color="#005195" textColor="#fff">
        Aurora
      </SectionHeader>
      <ListRow href="/track/2016" overline="BNSF #2016 to" title="Chicago" value="21m" note="12:05 PM" />
      <BarButton onClick={() => history.back()}>Go Back</BarButton>
    </Stack>
  </Page>
);
```

## Use it with Svelte, plain HTML or anything else

Load `styles.css` and use the classes. Colors are set with two variables:

```html
<a class="ts-bar-button" href="/map" style="--ts-bar-bg: #0039a6; --ts-bar-fg: #fff">View on a Map</a>
```

[demo/plain.html](demo/plain.html) has the markup for every component.

Most [charts](#charts) are only HTML and CSS too, including their popups. `--ts-value` is the value of a mark, `--ts-max` the top of the scale, and `--ts-x` how far right the mark is, from 0 to 100, which keeps its popup inside the chart. `lineChart`, `laneChart` and `gridChart` are drawn with JavaScript, without React. They take an empty element inside a `.ts-chart` and the same options as the components:

```js
import { arrowKeys, lineChart } from "transitstatus-components/charts";

const data = [
  { label: "Dec 25", value: 9120 },
  { label: "Dec 26", value: 10574 }
];
const users = lineChart(document.querySelector("#users"), { data });
users.update({ data: [...data, { label: "Dec 27", value: 8033 }] });

// once per page, so that the arrow keys work in the HTML charts
document.addEventListener("keydown", arrowKeys);
```

In Svelte they are actions: `<div use:lineChart={{ data }}></div>`. On a page without any JavaScript, give every mark `tabindex="0"`, and not only the first one.

## Components

Every component also accepts `className`, `style`, `ref` and any attribute of the element it renders.

| Component | What it is | Props |
| --- | --- | --- |
| `Heading` | `h1` to `h6` | `level` (default 2), `size` to look like another level |
| `Text` | Paragraph | `size="sm"` or `"lg"`, `struck`, `as` |
| `TextLink` | Underlined link | `external` opens a new tab, `as` |
| `Code` | Inline code | |
| `Button` | Small button | `variant="solid"`, `size="sm"`, `fullWidth`, `disabled`, colors |
| `BarButton` | Full-width colored bar | `disabled`, colors |
| `IconButton` | Bare icon | `label` (required, for screen readers), `pressed` for toggles |
| `PageHeader` | Page title | `title`, children are the small lines below |
| `SectionHeader` | Bar above a list | `level`, `size="sm"`, colors |
| `BarHeader` | Bar with an action on the right | `title`, `action`, `level`, colors, children are the lines below |
| `Page` | Dark backdrop with the 800px column | |
| `Stack` | Vertical layout, 4px gap | `narrow` for the 400px column, `gap`, `as` |
| `Row` | Horizontal layout that wraps | `gap`, `align`, `justify`, `as` |
| `Grid` | Grid | `columns` (a number, or a CSS value like `"1fr auto"`), `gap`, `as` |
| `Panel` | Padded box | colors, `as` |
| `ListRow` | Title on the left, value on the right | `title`, `overline` above it, `value`, `note` below it, `dimmed`, `struck`, colors, children go under the title |
| `Badge` | Small label | colors |
| `ListMessage` | "Nothing here yet", loading and errors | `as` |
| `Input`, `Select` | Native controls | `variant="solid"`, `size="sm"` |
| `Checkbox` | Native checkbox | |
| `Field` | Label around any control | `label`, `stacked`, `size="sm"` |
| `Collapsible` | Bar that opens, a native `<details>` | `title`, `size="sm"`, `open`, `onToggle`, colors |
| `StopTimeline` | The line beside a list of `Stop`s | colors |
| `Stop` | `ListRow` for one stop | `passed`, `train` for the next stop or `train="here"` while the train is at it, `more` for a row that stands in for several stops |
| `NextTrains` | `ListRow` for one destination | `trains` like `[{ value: "4m", note: "11:47 AM" }]`, `value` for when there are none |
| `TripProgress` | How far along a trip is | `value` from 0 to 100, `from`, `fromNote`, `to`, `toNote`, `label` |
| `LineBullet` | Name of a line in its color | `round`, colors |
| `ServiceMark` | Icon behind a time | `status="live"`, `"scheduled"` or `"cancelled"`, `label` for screen readers |
| `Consist` | The cars of a train | `cars` like `[{ number: 7125, load: 22 }]`, where `load` is a percentage, `describe`, colors |
| `Stat` | One big number | `value`, `label`, `note`, `trend` (a list of values) for a small line, colors |
| `Meter` | How much of something | `label`, `value`, `max` (default 100), `goal`, `text`, colors |
| `RankedList` | `ListRow`s with a bar behind each | `items` with the props of a `ListRow` and a number as `value`, `max`, `format`, colors |
| `Table` | Native table that scrolls sideways if it has to | Cells with numbers get `className="ts-table__number"` |
| `Swatch` | A color with a caption below | `color`, `size="sm"`, children are the caption |
| `SwatchStrip` | Several colors in one row | `colors` like `[{ color: "#c60c30", name: "Red Line", label: "Howard to 95th" }]` |

- **Colors** means `color` for the background and `textColor` for the text. Text is white by default, so pass both for light backgrounds.
- **Links and buttons:** `Button`, `BarButton`, `ListRow`, `Stop` and `NextTrains` become a link with `href`. For a router, use `<BarButton as={Link} to="/map">`. Otherwise they are a `<button>`, except the last three, which only become one when they have `onClick`.
- **Spacing:** the site uses the default 4px between bars that belong together, and `<Stack gap={8}>` between groups.

## Charts

Pointing at a chart, tapping it or using the arrow keys shows the value in a popup. Nothing else has to be installed.

```jsx
<ColumnChart
  title="Trips per month"
  value={1800}
  note="in 2026 so far"
  data={[
    { label: "Jan", value: 812 },
    { label: "Feb", value: 988, partial: true }
  ]}
  color="#005195"
/>
```

| Component | What it's for | Props |
| --- | --- | --- |
| `ColumnChart` | Totals over time | `data` like above, with `partial` for a period that isn't over, `peak={false}` hides the number on the highest column, `height` |
| `LineChart` | Longer or denser series | `data` as `[{ label, value }]`, `fit` to not start at 0, `join` to connect gaps, `past` for older versions of the line, `peak`, `marked`, `height` |
| `BarChart` | Things with their own colors | `data` as `[{ label, value, color }]`. For stacked bars, `values` instead of `value`, named by `series` |
| `Heatmap` | Time-of-day patterns | `columns` as a list of labels, `rows` as `[{ label, values }]`, `scale={["Fewer", "More"]}` |
| `CalendarHeatmap` | A year of days | `year`, `data` like `{ "2026-08-14": 3 }`, `locale` |
| `WaitStrip` | The time between trains | `rows` as `[{ label, times }]`, `long` for the minutes from which a wait stands out, `formatTime` |
| `LaneChart` | Several recordings of the same time | `lanes` as `[{ label, values, min, max, range, format }]`, `name`, `ticks`, `marked`, `height` of each lane |
| `GridChart` | Thousands of values | `columns` as `[{ label }]`, `rows` as `[{ label, values }]`, `invert` to make the lowest the brightest, `history` to draw the column being pointed at, `scale`, `hint`, `corner`, `marked`, `height` |

- **Header:** every chart takes `title`, `overline`, `value` and `note` like a `ListRow`, and colors. Marks in a dark color are made lighter, so that they can be seen.
- **Popup:** `format` writes the numbers and `describe` the first line of the popup, such as `(trains) => trains + " trains"`. Under it is the item's `label`, or its `name` if it should say more. Charts that can have gaps show `empty` there.
- **`readout="header"`** shows the value in the header instead of in a popup. `LaneChart` does that already, unless it gets `readout="popup"`. Without React, it's the class `ts-chart--readout-header`.
- **Axis:** shows as many labels as fit, or only those of the items with `tick: true`.

[index.d.ts](types/index.d.ts) and [charts.d.ts](types/charts.d.ts) explain every prop.

## Change the theme

[src/styles/tokens.css](src/styles/tokens.css) lists every color, size and font. Override them in a stylesheet that loads after this one:

```css
:root {
  --ts-color-page: #111;
  --ts-font: "Inter", sans-serif;
}
```

A light theme also needs `--ts-color-scheme: light`, for what the browser draws itself, such as an open `Select`.

## Work on the library

- `npm run dev` shows every component with its variations and props at http://localhost:3000. A page with the markup for use without React is at `/demo/plain.html`.
- `npm run build` writes the package to `dist/`.
- `npm run build:demo` writes the demo website to `dist-demo/`, and `npm run preview` shows it.
- Charts that have to be drawn are in [src/charts/plain/](src/charts/plain/), without React. Their components only pass the props on.

A new component needs its `.jsx` file, its CSS and an entry in the list in [base.css](src/styles/base.css), an export in [index.js](src/index.js), its types in [index.d.ts](types/index.d.ts), and examples in both demo pages: a `Doc` in [demo/sections/](demo/sections/) and the markup in [plain.html](demo/plain.html). The code shown under each example is taken from the section's file.