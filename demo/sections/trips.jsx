import {
  BarHeader,
  Consist,
  LineBullet,
  ListRow,
  NextTrains,
  Panel,
  Row,
  ServiceMark,
  Stop,
  StopTimeline,
  Text,
  TripProgress
} from "../../src/index.js";
import { colorProps, Doc, Example } from "../docs.jsx";

const Trips = () => (
  <>
    <Doc
      name="StopTimeline"
      about="The line beside a list of stops. What is inside it are `Stop`s."
      props={{ color: ["string", "The color of the line. Dark ones are made lighter."], children: ["Stop", "The stops, in order."] }}
    >
      <Example title="A trip">
        <StopTimeline color="#c60c30">
          <Stop title="Addison" note="left 11:38 AM" passed />
          <Stop title="Belmont" note="left 11:41 AM" passed />
          <Stop title="Fullerton" value="2m" note="11:45 AM" train />
          <Stop title="North/Clybourn" value="5m" note="11:48 AM" />
          <Stop title="17 more stops" more />
          <Stop title="95th/Dan Ryan" value="35m" note="12:18 PM" />
        </StopTimeline>
      </Example>
      <Example title="Not started" about="Without a train, for a line or a schedule.">
        <StopTimeline color="#522398">
          <Stop title="Linden" note="12:04 PM" />
          <Stop title="Central" note="12:06 PM" />
          <Stop title="Noyes" note="12:08 PM" />
        </StopTimeline>
      </Example>
    </Doc>

    <Doc
      name="Stop"
      about="One stop in a `StopTimeline`."
      also="ListRow"
      props={{
        passed: ["boolean", "The train has left this stop, so it is dimmed."],
        train: ['boolean | "here"', "The train is on its way to this stop, or at it with `here`."],
        more: ["boolean", "Stands in for several stops, so the line is dotted."]
      }}
    >
      <Example title="On its way" about="The train is between two stops.">
        <StopTimeline color="#00a1de">
          <Stop title="Damen" passed />
          <Stop title="Western" value="1m" train />
          <Stop title="California" value="3m" />
        </StopTimeline>
      </Example>
      <Example title="At the stop">
        <StopTimeline color="#00a1de">
          <Stop title="Damen" passed />
          <Stop title="Western" value="Now" train="here" />
          <Stop title="California" value="2m" />
        </StopTimeline>
      </Example>
      <Example title="Stops left out">
        <StopTimeline color="#00a1de">
          <Stop title="Western" value="1m" />
          <Stop title="11 more stops" href="#Stop" more />
          <Stop title="O'Hare" value="38m" />
        </StopTimeline>
      </Example>
      <Example title="Transfers and skipped stops">
        <StopTimeline color="#c60c30">
          <Stop title="Belmont" value="4m">
            <Row as="span">
              <LineBullet color="#62361b">Brown</LineBullet>
              <LineBullet color="#522398">Purple</LineBullet>
            </Row>
          </Stop>
          <Stop title="Fullerton" value="Skipped" struck />
          <Stop title="North/Clybourn" value="9m" />
        </StopTimeline>
      </Example>
    </Doc>

    <Doc
      name="NextTrains"
      about="The next few trains to one destination, with the first one larger."
      also="ListRow"
      props={{
        trains: ["{ value, note }[]", "The trains, soonest first. `value` is the wait and `note` the time."],
        value: ["ReactNode", "Shown when there are no trains."],
        note: ["ReactNode", "Shown under it when there are no trains."]
      }}
    >
      <Example title="Three trains">
        <NextTrains
          overline="Red Line to"
          title="Howard"
          trains={[
            { value: "4m", note: "11:47 AM" },
            { value: "11m", note: "11:54 AM" },
            { value: "19m", note: "12:02 PM" }
          ]}
          color="#c60c30"
        />
      </Example>
      <Example title="Without times">
        <NextTrains
          title="Linden"
          trains={[{ value: "Due" }, { value: "21m" }]}
          color="#522398"
        />
      </Example>
      <Example title="No trains">
        <NextTrains overline="Brown Line to" title="Kimball" trains={[]} value="No trains" color="#62361b" />
      </Example>
      <Example title="Link to a train">
        <NextTrains
          href="#NextTrains"
          overline="Yellow Line to"
          title="Howard"
          trains={[{ value: "7m", note: "11:50 AM" }]}
          color="#f9e300"
          textColor="#000"
        />
      </Example>
    </Doc>

    <Doc
      name="TripProgress"
      about="How far along a trip is. It is drawn in the color of the text, so it fits on any bar."
      props={{
        value: ["number", "From 0 to 100."],
        from: ["ReactNode", "Where the trip starts, on the left."],
        fromNote: ["ReactNode", "A line below it, usually the time."],
        to: ["ReactNode", "Where the trip ends, on the right."],
        toNote: ["ReactNode", "A line below it, usually the time."],
        label: ["string", "What screen readers call it. The two ends by default."]
      }}
    >
      <Example title="In a header">
        <BarHeader level={5} title="Red Line Train #823" color="#c60c30">
          <Text>Next stop Fullerton in 2m</Text>
          <TripProgress value={42} from="Howard" fromNote="11:16 AM" to="95th/Dan Ryan" toNote="12:18 PM" />
        </BarHeader>
      </Example>
      <Example title="On a light color">
        <BarHeader level={5} title="Brightline #641" color="#ffe600" textColor="#000">
          <TripProgress value={80} from="Miami" to="Orlando" />
        </BarHeader>
      </Example>
      <Example title="Only the bar" about="Give it a `label`, because there are no ends to name it.">
        <Panel>
          <TripProgress value={15} label="Trip to Aurora" />
        </Panel>
      </Example>
    </Doc>

    <Doc
      name="LineBullet"
      about="The name of a line in its color, for transfers, alerts and tables."
      props={{ round: ["boolean", "A circle, for systems with one letter or number per line."], ...colorProps }}
    >
      <Example title="Names">
        <Row>
          <LineBullet color="#c60c30">Red</LineBullet>
          <LineBullet color="#62361b">Brown</LineBullet>
          <LineBullet color="#f9e300" textColor="#000">
            Yellow
          </LineBullet>
        </Row>
      </Example>
      <Example title="Round">
        <Row>
          <LineBullet round color="#ee352e">
            2
          </LineBullet>
          <LineBullet round color="#00933c">
            4
          </LineBullet>
          <LineBullet round color="#0039a6">
            A
          </LineBullet>
          <LineBullet round color="#fccc0a" textColor="#000">
            Q
          </LineBullet>
        </Row>
      </Example>
      <Example title="In a sentence">
        <Text>
          Transfer to the <LineBullet color="#522398">Purple</LineBullet> Line at Belmont.
        </Text>
      </Example>
      <Example title="In a row">
        <ListRow title="Belmont">
          <Row as="span">
            <LineBullet color="#c60c30">Red</LineBullet>
            <LineBullet color="#62361b">Brown</LineBullet>
          </Row>
        </ListRow>
      </Example>
    </Doc>

    <Doc
      name="ServiceMark"
      about="A small icon behind a time that tells how certain it is. It takes the size and color of the text."
      props={{
        status: ['"live" | "scheduled" | "cancelled"', "Which icon. `live` by default, which moves unless the system asks for less motion."],
        label: ["string", "What screen readers say. The status by default."]
      }}
    >
      <Example title="Live">
        <ListRow
          title="Howard"
          value={
            <>
              4m <ServiceMark status="live" />
            </>
          }
          color="#c60c30"
        />
      </Example>
      <Example title="Scheduled">
        <ListRow
          title="Howard"
          value={
            <>
              11m <ServiceMark status="scheduled" />
            </>
          }
          color="#c60c30"
        />
      </Example>
      <Example title="Cancelled">
        <ListRow
          title="Howard"
          value={
            <>
              19m <ServiceMark status="cancelled" />
            </>
          }
          color="#c60c30"
          struck
        />
      </Example>
      <Example title="In text">
        <Text>
          <ServiceMark status="live" /> Live, as of 11:43 AM
        </Text>
      </Example>
    </Doc>

    <Doc
      name="Consist"
      about="The cars of a train, front first, filled by how full they are. Point at a car to see its number and load."
      props={{
        cars: ["{ number, load, name }[]", "The cars. `load` goes from 0 to 100, and both it and `name` can be left out."],
        describe: ["(load, car) => ReactNode", "The first line of the popup. A percentage by default."],
        color: ["string", "The color of the cars. Dark ones are made lighter."]
      }}
    >
      <Example title="With loads">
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
      </Example>
      <Example title="With names" about="A `name` is added to the popup. Without a load, the car is gray.">
        <Panel>
          <Consist
            color="#005195"
            cars={[
              { number: 8541, name: "Cab car", load: 40 },
              { number: 6112, name: "Coach", load: 75 },
              { number: 6087, name: "Coach" },
              { number: 211, name: "Locomotive" }
            ]}
          />
        </Panel>
      </Example>
    </Doc>
  </>
);

export default Trips;
