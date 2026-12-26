# transitstatus-components

All the styling is in one stylesheet. The React components are thin wrappers that put its classes on ordinary HTML elements, so projects without React can use the classes directly.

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

- **Colors** means `color` for the background and `textColor` for the text. Text is white by default, so pass both for light backgrounds.
- **Links and buttons:** `Button`, `BarButton` and `ListRow` become a link with `href`. For a router, use `<BarButton as={Link} to="/map">`. Otherwise they are a `<button>`, except `ListRow`, which only becomes one when it has `onClick`.
- **Spacing:** the site uses the default 4px between bars that belong together, and `<Stack gap={8}>` between groups.

## Change the theme

[src/styles/tokens.css](src/styles/tokens.css) lists every color, size and font. Override them in a stylesheet that loads after this one:

```css
:root {
  --ts-color-page: #111;
  --ts-font: "Inter", sans-serif;
}
```

## Work on the library

- `npm run dev` shows every component at http://localhost:3001. The same page without React is at `/demo/plain.html`.
- `npm run build` writes `dist/`.

A new component needs its `.jsx` file, its CSS and an entry in the list in [base.css](src/styles/base.css), an export in [index.js](src/index.js), its types in [index.d.ts](types/index.d.ts), and an example in both demo pages.
