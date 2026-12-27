import { Badge, ListMessage, ListRow, Row } from "../../src/index.js";
import { colorProps, Doc, Example, linkProps } from "../docs.jsx";

const Rows = () => (
  <>
    <Doc
      name="ListRow"
      about="The main part of every list, with a title on the left and a value on the right. Every part is optional."
      props={{
        title: ["ReactNode", "The large text on the left."],
        overline: ["ReactNode", "A smaller line above the title."],
        value: ["ReactNode", "The large text on the right."],
        note: ["ReactNode", "A smaller line under the value."],
        children: ["ReactNode", "Shown under the title."],
        dimmed: ["boolean", "Fades it, for what is in the past."],
        struck: ["boolean", "Draws a line through the title, value and note, for what was cancelled."],
        onClick: ["function", "Makes it a button, unless it is a link."],
        ...colorProps,
        ...linkProps
      }}
    >
      <Example title="Every part">
        <ListRow
          href="#ListRow"
          overline="BNSF Train #2016 to"
          title="Chicago Union Station"
          value="21m"
          note="12:05 PM"
          color="#29c233"
          textColor="#000"
        />
      </Example>
      <Example title="Only some parts">
        <ListRow title="Aurora" />
        <ListRow title="Naperville" value="8m" />
        <ListRow overline="Next stop" title="Lisle" />
      </Example>
      <Example title="Dimmed">
        <ListRow title="Aurora" value="Departed" note="11:22 AM" color="#005195" dimmed />
        <ListRow title="Naperville" value="8m" note="11:51 AM" color="#005195" />
      </Example>
      <Example title="Struck" about="The line is red, or white if the row is red.">
        <ListRow title="Chicago" value="21m" note="12:05 PM" color="#005195" struck />
        <ListRow title="Howard" value="4m" note="11:47 AM" color="#c60c30" struck />
      </Example>
      <Example title="With badges" about="Use `span` elements inside, because the row can be a button.">
        <ListRow title="Train #2016" value="No ETA">
          <Row as="span">
            <Badge>Cab car</Badge>
            <Badge>8541</Badge>
          </Row>
        </ListRow>
      </Example>
      <Example title="Long titles" about="The title wraps, and the value keeps its place.">
        <ListRow title="Harlem Avenue via Forest Park and Oak Park" value="1h 21m" note="01:05 PM" />
      </Example>
    </Doc>

    <Doc name="Badge" about="A small label for details such as car numbers." props={colorProps}>
      <Example title="Default">
        <Row>
          <Badge>Cab car</Badge>
          <Badge>8541</Badge>
        </Row>
      </Example>
      <Example title="Colors">
        <Row>
          <Badge color="#ffe600" textColor="#000">
            Delayed
          </Badge>
          <Badge color="#c60c30">Cancelled</Badge>
          <Badge color="#29c233" textColor="#000">
            On time
          </Badge>
        </Row>
      </Example>
      <Example title="In a colored row" about="It keeps its own color instead of taking the row's.">
        <ListRow title="Train #2016" color="#005195">
          <Badge>8541</Badge>
        </ListRow>
      </Example>
    </Doc>

    <Doc
      name="ListMessage"
      about="Takes the place of a list that is empty, loading or couldn't be loaded."
      props={{ as: ["component | string", "The element, `p` by default. Use `li` inside a list."] }}
    >
      <Example title="Empty">
        <ListMessage>No trains are running right now.</ListMessage>
      </Example>
      <Example title="Loading" about="With a `role`, so that screen readers announce it.">
        <ListMessage role="status">Loading trains…</ListMessage>
      </Example>
      <Example title="Error">
        <ListMessage role="alert">The trains couldn't be loaded. Try again in a minute.</ListMessage>
      </Example>
    </Doc>
  </>
);

export default Rows;
