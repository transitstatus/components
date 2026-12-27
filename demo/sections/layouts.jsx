import { Badge, Button, Grid, ListRow, Panel, Row, Stack, Text } from "../../src/index.js";
import { colorProps, Doc, Example } from "../docs.jsx";

const gap = ["number | string", "The space between the items. 4px by default."];
const as = ["component | string", "The element, `div` by default."];

const page = `<Page>
  <PageHeader title="Metra Train Tracker" />
  <Stack narrow>…</Stack>
</Page>`;

const Layouts = () => (
  <>
    <Doc
      name="Page"
      about="The dark backdrop with a column of up to 800px in the middle. Use one per page, around everything. This page is in one too. It has no props of its own."
      code={page}
    />

    <Doc
      name="Stack"
      about="Puts its items below each other."
      props={{
        narrow: ["boolean", "Limits it to the 400px column that lists are shown in."],
        gap,
        as: ["component | string", "The element, `div` by default. `ul` and `ol` are shown without bullets."]
      }}
    >
      <Example title="Default gap" about="4px, for bars that belong together.">
        <Stack>
          <Panel>Aurora</Panel>
          <Panel>Naperville</Panel>
          <Panel>Lisle</Panel>
        </Stack>
      </Example>
      <Example title="Larger gap" about="8px, between groups.">
        <Stack gap={8}>
          <Panel>Aurora</Panel>
          <Panel>Naperville</Panel>
          <Panel>Lisle</Panel>
        </Stack>
      </Example>
      <Example title="As a list">
        <Stack as="ul">
          <ListRow as="li" title="Aurora" />
          <ListRow as="li" title="Naperville" />
        </Stack>
      </Example>
      <Example title="Narrow" about="Never wider than 400px, however much room there is." wide>
        <Stack narrow>
          <Panel>Aurora</Panel>
          <Panel>Naperville</Panel>
        </Stack>
      </Example>
    </Doc>

    <Doc
      name="Row"
      about="Puts its items next to each other, and wraps them if there isn't enough room."
      props={{
        gap,
        align: ["align-items", "How items of different heights line up. `center` by default."],
        justify: ["justify-content", "How the items are spread out. At the start by default."],
        as
      }}
    >
      <Example title="Wrapping">
        <Row>
          <Badge>Aurora</Badge>
          <Badge>Route 59</Badge>
          <Badge>Naperville</Badge>
          <Badge>Lisle</Badge>
          <Badge>Belmont</Badge>
          <Badge>Downers Grove</Badge>
          <Badge>Fairview Avenue</Badge>
        </Row>
      </Example>
      <Example title="Spread out">
        <Row justify="space-between">
          <Text>12 trains</Text>
          <Button size="sm">Refresh</Button>
        </Row>
      </Example>
      <Example title="Same height" about="With `stretch`, instead of being centered.">
        <Row align="stretch">
          <Panel>
            Two
            <br />
            lines
          </Panel>
          <Panel>One line</Panel>
        </Row>
      </Example>
      <Example title="Larger gap">
        <Row gap={16}>
          <Badge>Aurora</Badge>
          <Badge>Lisle</Badge>
          <Badge>Belmont</Badge>
        </Row>
      </Example>
    </Doc>

    <Doc
      name="Grid"
      about="Puts its items in columns."
      props={{
        columns: ["number | string", "A number of equal columns, or any `grid-template-columns` value. 2 by default."],
        gap,
        as
      }}
    >
      <Example title="Equal columns">
        <Grid columns={3}>
          <Panel>1</Panel>
          <Panel>2</Panel>
          <Panel>3</Panel>
          <Panel>4</Panel>
          <Panel>5</Panel>
          <Panel>6</Panel>
        </Grid>
      </Example>
      <Example title="Different columns">
        <Grid columns="1fr auto">
          <Panel>Takes the room that is left</Panel>
          <Panel>As needed</Panel>
        </Grid>
      </Example>
      <Example title="As many as fit" about="Two columns here, and one on a phone." wide>
        <Grid columns="repeat(auto-fit, minmax(min(100%, 340px), 1fr))" gap={8}>
          <Panel>Arrivals</Panel>
          <Panel>Departures</Panel>
        </Grid>
      </Example>
    </Doc>

    <Doc
      name="Panel"
      about="A box with some padding, for text and anything else that isn't a bar."
      props={{ ...colorProps, as }}
    >
      <Example title="Default">
        <Panel>
          <Text>Trains run every 20 minutes today.</Text>
        </Panel>
      </Example>
      <Example title="Colored">
        <Panel color="#ffe600" textColor="#000">
          <Text>Expect delays of up to 30 minutes.</Text>
        </Panel>
      </Example>
    </Doc>
  </>
);

export default Layouts;
