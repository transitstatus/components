import { Grid, LineBullet, Meter, RankedList, Stat, Table } from "../../src/index.js";
import { Doc, Example } from "../docs.jsx";

const Stats = () => (
  <>
    <Doc
      name="Stat"
      about="One big number and what it means. Several of them go in a `Grid`."
      props={{
        value: ["ReactNode", "The big number. Numbers get thousands separators, and text stays as it is."],
        label: ["ReactNode", "What it is."],
        note: ["ReactNode", "A smaller line below, such as a comparison."],
        trend: ["number[]", "Drawn as a small line, oldest first."],
        color: ["string", "The color of that line. Dark ones are made lighter."]
      }}
    >
      <Example title="Number and text">
        <Grid>
          <Stat value={18402} label="miles traveled" />
          <Stat value="14d 6h" label="on trains" />
        </Grid>
      </Example>
      <Example title="With a note">
        <Grid>
          <Stat value="CHI" label="top station" note="31 visits" />
          <Stat value={12} label="new stations" note="▲ 4 more than 2025" />
        </Grid>
      </Example>
      <Example title="With a trend">
        <Grid>
          <Stat
            value={41}
            label="trips taken"
            note="▲ 9 more than 2025"
            trend={[2, 3, 1, 4, 3, 5, 6, 4, 3, 4, 3, 3]}
            color="#005195"
          />
          <Stat value={8} label="delays" trend={[0, 2, 0, 1, 0, 0, 3, 0, 1, 0, 0, 1]} color="#c60c30" />
        </Grid>
      </Example>
    </Doc>

    <Doc
      name="Meter"
      about="How much of something there is, out of a known total."
      props={{
        label: ["ReactNode", "What it is, on the left."],
        value: ["number", "How much of it there is."],
        max: ["number", "The total. 100 by default."],
        goal: ["number", "Marked on the bar, on the same scale as `value`."],
        text: ["ReactNode", "Written on the right. A percentage by default."],
        color: ["string", "The color of the bar. Dark ones are made lighter."]
      }}
    >
      <Example title="Percentage">
        <Meter label="Train #823" value={63} color="#c60c30" />
      </Example>
      <Example title="With a goal">
        <Meter label="BNSF on time, goal 95%" value={88} goal={95} color="#29c233" />
      </Example>
      <Example title="Out of another total">
        <Meter label="Stations visited" value={97} max={146} text="97 of 146" color="#005195" />
      </Example>
      <Example title="Without a color">
        <Meter label="Seats taken" value={41} />
      </Example>
    </Doc>

    <Doc
      name="RankedList"
      about="`ListRow`s with a bar behind each, numbered from the top. Pass the items highest first."
      props={{
        items: ["ListRow props[]", "The rows. They take the props of a `ListRow`, but `value` has to be a number."],
        max: ["number", "The value of a full bar. The highest one by default."],
        format: ["(value) => ReactNode", "How the numbers are written."],
        color: ["string", "The color of the bars. Light ones are made darker, so the text can be read."]
      }}
    >
      <Example title="Default">
        <RankedList
          items={[
            { title: "Chicago Union Station", value: 412 },
            { title: "New York Penn", value: 388 },
            { title: "Washington Union", value: 301 },
            { title: "Milwaukee", value: 236 }
          ]}
          color="#005195"
        />
      </Example>
      <Example title="Percentages" about="With `max`, so that a full bar is 100%.">
        <RankedList
          items={[
            { title: "Hiawatha", value: 91 },
            { title: "Lincoln Service", value: 78 },
            { title: "Lake Shore Limited", value: 52 }
          ]}
          max={100}
          format={(value) => `${value}%`}
          color="#62361b"
        />
      </Example>
      <Example title="Links with their own colors">
        <RankedList
          items={[
            { title: "Red Line", value: 46, color: "#c60c30", href: "#RankedList" },
            { title: "Blue Line", value: 52, color: "#00a1de", href: "#RankedList" },
            { title: "Green Line", value: 22, color: "#009b3a", href: "#RankedList" }
          ].sort((a, b) => b.value - a.value)}
        />
      </Example>
      <Example title="With notes">
        <RankedList
          items={[
            { title: "Chicago", note: "last on Dec 21", value: 31 },
            { title: "Milwaukee", note: "last on Dec 21", value: 14 }
          ]}
        />
      </Example>
    </Doc>

    <Doc
      name="Table"
      about="A native `table`. It scrolls sideways if it doesn't fit. Cells with numbers get the class `ts-table__number`, which lines them up on the right. It has no props of its own."
    >
      <Example title="With numbers" wide>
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
      </Example>
      <Example title="With row headers">
        <Table>
          <tbody>
            <tr>
              <th scope="row">
                <LineBullet color="#c60c30">Red</LineBullet>
              </th>
              <td className="ts-table__number">46 trains</td>
            </tr>
            <tr>
              <th scope="row">
                <LineBullet color="#00a1de">Blue</LineBullet>
              </th>
              <td className="ts-table__number">52 trains</td>
            </tr>
          </tbody>
        </Table>
      </Example>
      <Example title="Too wide">
        <Table>
          <thead>
            <tr>
              <th scope="col">Train</th>
              <th scope="col">From</th>
              <th scope="col">To</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empire Builder #7</td>
              <td>Chicago Union Station</td>
              <td>Seattle King Street</td>
              <td>12 minutes late</td>
            </tr>
          </tbody>
        </Table>
      </Example>
    </Doc>
  </>
);

export default Stats;
