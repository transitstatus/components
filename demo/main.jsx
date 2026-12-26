// Every component on one page. plain.html is the same page written with only the CSS classes.
import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Badge,
  BarButton,
  BarHeader,
  Button,
  Checkbox,
  Code,
  Collapsible,
  Field,
  Grid,
  Heading,
  IconButton,
  Input,
  ListMessage,
  ListRow,
  Page,
  PageHeader,
  Panel,
  Row,
  SectionHeader,
  Select,
  Stack,
  Text,
  TextLink
} from "../src/index.js";

const blue = { color: "#005195", textColor: "#fff" };
const green = { color: "#29c233", textColor: "#000" };
const yellow = { color: "#ffe600", textColor: "#000" };

const Demo = () => {
  const [favorite, setFavorite] = useState(false);

  return (
    <Page>
      <PageHeader title="Transitstatus Components">
        <Text>
          The same page <TextLink href="/demo/plain.html">without React</TextLink>
        </Text>
      </PageHeader>

      <Stack narrow gap={8}>
        <Stack id="text">
          <SectionHeader>Text</SectionHeader>
          <Panel>
            <Heading level={3}>Heading</Heading>
            <Text>
              Text with a <TextLink href="#text">link</TextLink> and <Code>code</Code>
            </Text>
            <Text size="lg">Large text</Text>
            <Text size="sm">Small text</Text>
            <Text struck>Struck text</Text>
          </Panel>
        </Stack>

        <Stack id="buttons">
          <SectionHeader>Buttons</SectionHeader>
          <Row>
            <Button>Outline</Button>
            <Button variant="solid">Solid</Button>
            <Button {...blue}>Colored</Button>
            <Button disabled>Disabled</Button>
            <Button size="sm">Small</Button>
            <Button variant="solid" size="sm">
              Small solid
            </Button>
          </Row>
          <Button fullWidth>Full width</Button>
          <BarButton href="#buttons" {...green}>
            Bar that is a link
          </BarButton>
          <BarButton href="#buttons" {...yellow}>
            Another one
          </BarButton>
          <BarButton>Bar that is a button</BarButton>
          <BarButton disabled>Disabled bar</BarButton>
        </Stack>

        <Stack id="headers">
          <SectionHeader {...blue}>Headers</SectionHeader>
          <BarHeader
            title="Bar header"
            action={
              <IconButton label="Favorite" pressed={favorite} onClick={() => setFavorite(!favorite)}>
                {favorite ? "♥" : "♡"}
              </IconButton>
            }
            {...blue}
          />
          <BarHeader title="With details" color="#333">
            <Text>As of 11:43 AM</Text>
          </BarHeader>
          <SectionHeader level={3} size="sm">
            Small section header
          </SectionHeader>
        </Stack>

        <Stack id="layouts">
          <SectionHeader>Layouts</SectionHeader>
          <Grid columns={3}>
            <Panel>Grid</Panel>
            <Panel>of</Panel>
            <Panel>panels</Panel>
          </Grid>
          <Row justify="space-between">
            <Text>Row, start</Text>
            <Text>Row, end</Text>
          </Row>
        </Stack>

        <Stack id="rows">
          <SectionHeader>List rows</SectionHeader>
          <ListRow
            href="#rows"
            overline="BNSF Train #2016 to"
            title="Chicago Union Station"
            value="21m"
            note="12:05 PM"
            {...green}
          />
          <ListRow
            href="#rows"
            overline="Dimmed"
            title="Chicago Union Station"
            value="1h 21m"
            note="01:05 PM"
            dimmed
            {...green}
          />
          <ListRow
            href="#rows"
            overline="Struck"
            title="Chicago Union Station"
            value="2h 21m"
            note="02:05 PM"
            struck
            {...blue}
          />
          <ListRow title="With badges" value="No ETA">
            <Row as="span">
              <Badge>Cab car</Badge>
              <Badge>8541</Badge>
              <Badge {...yellow}>Colored</Badge>
            </Row>
          </ListRow>
          <ListMessage>Nothing here yet.</ListMessage>
        </Stack>

        <Stack id="forms">
          <SectionHeader>Forms</SectionHeader>
          <Field label="Checkbox">
            <Checkbox defaultChecked />
          </Field>
          <Field label="Select">
            <Select>
              <option>Oneko</option>
              <option>Boris</option>
            </Select>
          </Field>
          <Field label="A number input with a label long enough to wrap">
            <Input type="number" min={1} defaultValue={12} />
          </Field>
          <Field label="Stacked, small and solid" size="sm" stacked>
            <Input variant="solid" size="sm" placeholder="Placeholder" />
          </Field>
          <Row align="stretch">
            <Input variant="solid" size="sm" placeholder="Train number" aria-label="Train number" />
            <BarButton>Track Train</BarButton>
          </Row>
        </Stack>

        <Stack id="collapsibles">
          <SectionHeader>Collapsible sections</SectionHeader>
          <Collapsible title="Closed">
            <ListMessage>Hidden until opened.</ListMessage>
          </Collapsible>
          <Collapsible title="Alerts" open {...blue}>
            <Collapsible title="A smaller one inside" size="sm" open>
              <Panel>It keeps its own color.</Panel>
            </Collapsible>
          </Collapsible>
        </Stack>
      </Stack>
    </Page>
  );
};

createRoot(document.getElementById("root")).render(<Demo />);
