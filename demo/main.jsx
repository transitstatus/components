// Every component on one page. plain.html is the same page written with only the CSS classes.
import { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Badge,
  BarButton,
  BarChart,
  BarHeader,
  Button,
  CalendarHeatmap,
  Checkbox,
  Code,
  Collapsible,
  ColumnChart,
  Consist,
  Field,
  Grid,
  GridChart,
  Heading,
  Heatmap,
  IconButton,
  Input,
  LaneChart,
  LineBullet,
  LineChart,
  ListMessage,
  ListRow,
  Meter,
  NextTrains,
  Page,
  PageHeader,
  Panel,
  RankedList,
  Row,
  SectionHeader,
  Select,
  ServiceMark,
  Stack,
  Stat,
  Stop,
  StopTimeline,
  Table,
  Text,
  TextLink,
  TripProgress,
  WaitStrip
} from "../src/index.js";
import {
  change,
  dollars,
  hours,
  hoursOnTrains,
  leases,
  lines,
  months,
  recorder,
  rent,
  trainsPerHour,
  users,
  waits
} from "./data.js";

const blue = { color: "#005195", textColor: "#fff" };
const green = { color: "#29c233", textColor: "#000" };
const yellow = { color: "#ffe600", textColor: "#000" };
const red = { color: "#c60c30", textColor: "#fff" };
const purple = { color: "#522398", textColor: "#fff" };
const brown = { color: "#62361b", textColor: "#fff" };

// two columns, or one when there isn't enough room
const columns = "repeat(auto-fit, minmax(min(100%, 340px), 1fr))";

const Trips = () => (
  <Stack id="trips">
    <SectionHeader>Trips and stations</SectionHeader>
    <Grid columns={columns} gap={8} style={{ alignItems: "start" }}>
      <Stack gap={8}>
        <StopTimeline {...red}>
          <Stop title="Addison" note="left 11:38 AM" passed />
          <Stop title="Belmont" note="left 11:41 AM" passed>
            <Row as="span">
              <LineBullet {...brown}>Brown</LineBullet>
              <LineBullet {...purple}>Purple</LineBullet>
            </Row>
          </Stop>
          <Stop title="Fullerton" value="2m" note="11:45 AM" train />
          <Stop title="North/Clybourn" value="5m" note="11:48 AM" />
          <Stop title="17 more stops" href="#trips" more />
          <Stop title="95th/Dan Ryan" value="35m" note="12:18 PM" />
        </StopTimeline>
        <BarHeader title="Red Line Train #823" {...red}>
          <Text>Next stop Fullerton in 2m</Text>
          <TripProgress value={42} from="Howard" fromNote="11:16 AM" to="95th/Dan Ryan" toNote="12:18 PM" />
        </BarHeader>
      </Stack>
      <Stack gap={8}>
        <Stack>
          <NextTrains
            overline="Red Line to"
            title="Howard"
            trains={[
              { value: "4m", note: "11:47 AM" },
              { value: "11m", note: "11:54 AM" },
              { value: "19m", note: "12:02 PM" }
            ]}
            {...red}
          />
          <NextTrains
            overline="Purple Line to"
            title="Linden"
            trains={[
              { value: "Due", note: "11:43 AM" },
              { value: "21m", note: "12:04 PM" }
            ]}
            {...purple}
          />
          <NextTrains overline="Brown Line to" title="Kimball" value="No trains" {...brown} />
        </Stack>
        <Stack>
          <ListRow
            overline="Red Line #823 to"
            title="Howard"
            value={
              <>
                4m <ServiceMark status="live" />
              </>
            }
            note="11:47 AM"
            {...red}
          />
          <ListRow
            overline="Red Line #827 to"
            title="Howard"
            value={
              <>
                11m <ServiceMark status="scheduled" />
              </>
            }
            note="11:54 AM"
            {...red}
          />
          <ListRow
            overline="Red Line #831 to"
            title="Howard"
            value={
              <>
                19m <ServiceMark status="cancelled" />
              </>
            }
            note="12:02 PM"
            struck
            {...red}
          />
        </Stack>
        <ListRow title="Fulton St">
          <Row as="span">
            <LineBullet round color="#ee352e">
              2
            </LineBullet>
            <LineBullet round color="#00933c">
              4
            </LineBullet>
            <LineBullet round color="#0039a6">
              A
            </LineBullet>
            <LineBullet round color="#996633">
              J
            </LineBullet>
          </Row>
        </ListRow>
        <Panel>
          <Consist
            color="#00985f"
            cars={[
              { number: 7125, load: 22 },
              { number: 7126, load: 35 },
              { number: 7403, load: 58 },
              { number: 7404, load: 81 },
              { number: 7261, load: 94 },
              { number: 7262, load: 67 }
            ]}
            describe={(load) => `${load}% full`}
          />
        </Panel>
      </Stack>
    </Grid>
  </Stack>
);

const Stats = () => (
  <Stack id="stats">
    <SectionHeader>Stats</SectionHeader>
    <Grid columns={columns} gap={8} style={{ alignItems: "start" }}>
      <Stack gap={8}>
        <Grid>
          <Stat
            value={41}
            label="trips taken"
            note="▲ 9 more than 2025"
            trend={[2, 3, 1, 4, 3, 5, 6, 4, 3, 4, 3, 3]}
            {...blue}
          />
          <Stat
            value={18402}
            label="miles traveled"
            note="▲ 2,118 more than 2025"
            trend={[900, 1400, 300, 1500, 1200, 2300, 3100, 1900, 1100, 1700, 1600, 1402]}
            {...blue}
          />
          <Stat value="14d 6h" label="on trains" note="▼ 7h less than 2025" />
          <Stat value="CHI" label="top station" note="31 visits" />
        </Grid>
        <Stack>
          <Meter label="BNSF on time, goal 95%" value={88} goal={95} {...green} />
          <Meter label="Train #823" value={63} text="63% full" {...red} />
        </Stack>
      </Stack>
      <Stack gap={8}>
        <RankedList
          items={[
            { title: "Chicago Union Station", value: 412 },
            { title: "New York Penn", value: 388 },
            { title: "Washington Union", value: 301 },
            { title: "Milwaukee", value: 236 }
          ]}
          {...blue}
        />
        <Table>
          <thead>
            <tr>
              <th scope="col">Date</th>
              <th scope="col">Train</th>
              <th scope="col">Trip</th>
              <th scope="col" className="ts-table__number">
                Miles
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Dec 21</td>
              <td>Hiawatha #333</td>
              <td>CHI to MKE</td>
              <td className="ts-table__number">86</td>
            </tr>
            <tr>
              <td>Nov 29</td>
              <td>Lake Shore #49</td>
              <td>NYP to CHI</td>
              <td className="ts-table__number">959</td>
            </tr>
          </tbody>
        </Table>
      </Stack>
    </Grid>
  </Stack>
);

const Charts = () => {
  const [lease, setLease] = useState(12);
  const prices = useMemo(() => rent(lease), [lease]);

  return (
    <Stack id="charts">
      <SectionHeader>Charts</SectionHeader>
      <Grid columns={columns} gap={8} style={{ alignItems: "start" }}>
        <Stack gap={8}>
          <ColumnChart title="Trips per month" value={8947} note="in 2026 so far" data={months} {...blue} />
          <LineChart title="Users per day" value={users.at(-1).value} note="today" data={users} {...blue} />
          <LaneChart {...recorder} {...blue} />
        </Stack>
        <Stack gap={8}>
          <BarChart
            title="Trains running"
            value={172}
            note="as of 11:43 AM"
            data={lines}
            series={["On time", "5+ minutes late"]}
            describe={(total) => `${total} trains`}
            color="#2166b1"
          />
          <Heatmap
            title="Trains per hour"
            value={17}
            note="at the busiest"
            columns={hours}
            rows={trainsPerHour}
            scale={["Fewer", "More"]}
            describe={(trains) => `${trains} trains`}
            color="#00a1de"
          />
          <WaitStrip
            title="Waits at Logan Square"
            value="17 min"
            note="longest today"
            rows={waits}
            long={12}
            color="#00a1de"
          />
        </Stack>
      </Grid>
      <CalendarHeatmap
        title="Days on a train"
        value={Object.keys(hoursOnTrains).length}
        note="in 2026"
        year={2026}
        data={hoursOnTrains}
        describe={(hours) => (hours ? `${hours} hours` : "No trips")}
        {...blue}
      />
      <Field label="Lease">
        <Select value={lease} onChange={(event) => setLease(Number(event.target.value))}>
          {leases.map((months) => (
            <option key={months} value={months}>
              {months} months
            </option>
          ))}
        </Select>
      </Field>
      <GridChart
        title="Rent as a grid"
        value={prices.lowest}
        note="lowest today"
        columns={prices.columns}
        rows={prices.rows}
        invert
        history={change}
        scale={["Pricier", "Cheaper"]}
        hint={"Across: move-in date\nDown: day checked"}
        corner
        format={dollars}
        empty="No price"
        {...green}
      />
      <LineChart
        title="Rent as lines"
        value={prices.lowest}
        note="lowest today"
        data={prices.latest}
        past={prices.past}
        fit
        join
        peak={false}
        format={dollars}
        empty="No price"
        {...green}
      />
    </Stack>
  );
};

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

      <Stack gap={8} style={{ marginTop: 8 }}>
        <Trips />
        <Stats />
        <Charts />
      </Stack>
    </Page>
  );
};

createRoot(document.getElementById("root")).render(<Demo />);
