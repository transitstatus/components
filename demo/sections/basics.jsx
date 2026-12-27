import { BarButton, Button, Code, ColumnChart, Input, ListRow, Panel, Row, SectionHeader, Text } from "../../src/index.js";
import { Doc, Example } from "../docs.jsx";

const setup = `import "transitstatus-components/styles.css";
import { ListRow, Page, PageHeader, Stack } from "transitstatus-components";

const Station = () => (
  <Page>
    <PageHeader title="Metra Train Tracker" />
    <Stack narrow>
      <ListRow href="/track/2016" title="Chicago" value="21m" note="12:05 PM" />
    </Stack>
  </Page>
);`;

// what a router's link looks like from the outside
const Link = ({ to, ...props }) => <a href={`#${to}`} {...props} />;

const Basics = () => (
  <>
    <Doc
      name="Setup"
      about="Load the stylesheet once and import what you need. The page itself has to load the font Atkinson Hyperlegible Next and remove the margin of the `body`. Every component also accepts `className`, `style`, `ref` and any attribute of the element it renders."
      code={setup}
    />

    <Doc
      name="Colors"
      about="Most components take `color` for the background and `textColor` for the text. Without them they are gray with white text."
    >
      <Example title="Dark background" about="White text is the default.">
        <BarButton color="#005195">Metra</BarButton>
      </Example>
      <Example title="Light background" about="Pass both colors, so that the text can be read.">
        <BarButton color="#ffe600" textColor="#000">
          Brightline
        </BarButton>
      </Example>
      <Example title="Gradient" about="Any CSS background works.">
        <BarButton color="linear-gradient(to right, #c60c30, #522398)">Red and Purple Lines</BarButton>
      </Example>
      <Example title="Dark colors in charts" about="Thin marks in a dark color are made lighter. The bar keeps the color.">
        <ColumnChart
          title="Trains"
          data={[
            { label: "Mon", value: 12 },
            { label: "Tue", value: 15 },
            { label: "Wed", value: 9 }
          ]}
          height={60}
          color="#62361b"
        />
      </Example>
    </Doc>

    <Doc
      name="Links and buttons"
      about="`Button`, `BarButton`, `ListRow`, `Stop` and `NextTrains` choose their own element, so that keyboards and screen readers get the right one."
    >
      <Example title="Link" about="With `href`.">
        <BarButton href="#Links-and-buttons">View on a Map</BarButton>
      </Example>
      <Example title="Router link" about="With `as`. `Link` is the one from your router.">
        <BarButton as={Link} to="Links-and-buttons">
          View on a Map
        </BarButton>
      </Example>
      <Example title="Button" about="Without either. A `ListRow`, `Stop` or `NextTrains` also needs an `onClick`.">
        <BarButton>Go Back</BarButton>
        <ListRow title="Chicago" value="21m" onClick={() => {}} />
      </Example>
      <Example title="Neither" about="A `ListRow`, `Stop` or `NextTrains` without `href`, `as` or `onClick` is only content.">
        <ListRow title="Chicago" value="21m" />
      </Example>
    </Doc>

    <Doc
      name="Theme"
      about="These CSS variables are used by every component. Set them on `:root` in a stylesheet that loads after this one, or on any element to change only what is inside."
      kind="Variable"
      props={{
        "--ts-font": ['"Atkinson Hyperlegible Next"', "The font of everything but code."],
        "--ts-color-text": ["#fff", "Text, and the outline of buttons and inputs."],
        "--ts-color-backdrop": ["#171719", "Behind the page column."],
        "--ts-color-page": ["#222", "The page column, and the inside of outlined buttons and inputs."],
        "--ts-color-panel": ["#333", "Panels, badges, stats and tables."],
        "--ts-color-bar": ["#444", "Bars and rows without a color of their own."],
        "--ts-color-border": ["#555", "The outline of solid buttons and inputs."],
        "--ts-color-code": ["#ff974b", "Inline code."],
        "--ts-color-strike": ["red", "The line through struck text. On red bars it is white."],
        "--ts-color-mark": ["#aaa", "Charts without a color of their own."],
        "--ts-color-scheme": ["dark", "What the browser draws itself, such as an open `Select`."],
        "--ts-gap": ["4px", "Between the items of a `Stack`, `Row` or `Grid`."],
        "--ts-pad": ["8px", "Inside bars, rows and panels."],
        "--ts-radius": ["0px", "The corners of buttons, inputs and code."],
        "--ts-page-width": ["800px", "The widest a `Page` gets."],
        "--ts-column-width": ["400px", "The widest a `Stack` with `narrow` gets."]
      }}
    >
      <Example title="Default">
        <Panel>
          <SectionHeader level={5}>Metra</SectionHeader>
          <Text>
            Text with <Code>code</Code>
          </Text>
          <Row>
            <Input placeholder="Train number" aria-label="Train number" />
            <Button>Track</Button>
          </Row>
        </Panel>
      </Example>
      <Example title="Light">
        <Panel
          style={{
            "--ts-color-text": "#000",
            "--ts-color-page": "#fff",
            "--ts-color-panel": "#eee",
            "--ts-color-bar": "#ddd",
            "--ts-color-border": "#999",
            "--ts-color-code": "#a33c00",
            "--ts-color-scheme": "light"
          }}
        >
          <SectionHeader level={5}>Metra</SectionHeader>
          <Text>
            Text with <Code>code</Code>
          </Text>
          <Row>
            <Input placeholder="Train number" aria-label="Train number" />
            <Button>Track</Button>
          </Row>
        </Panel>
      </Example>
    </Doc>
  </>
);

export default Basics;
