import { useState } from "react";
import { Collapsible, ListRow, Panel, Text } from "../../src/index.js";
import { colorProps, Doc, Example } from "../docs.jsx";

const Collapsibles = () => {
  const [open, setOpen] = useState(false);

  return (
    <Doc
      name="Collapsible"
      about="A bar that opens what is below it. It is a native `details`, so it works without any state, and searching the page can open it in some browsers."
      props={{
        title: ["ReactNode", "The text in the bar."],
        size: ['"sm" | "md"', "`sm` is a thinner bar, for one inside another."],
        open: ["boolean", "Whether it is open."],
        onToggle: ["function", "Called when it opens or closes. `event.currentTarget.open` tells which."],
        name: ["string", "Only one of those with the same name is open at a time."],
        ...colorProps
      }}
    >
      <Example title="Closed">
        <Collapsible title="Service Alerts">
          <Panel>Elevator out of service at Fullerton.</Panel>
        </Collapsible>
      </Example>
      <Example title="Open and colored">
        <Collapsible title="Red Line" color="#c60c30" open>
          <ListRow title="Howard" value="4m" />
          <ListRow title="95th/Dan Ryan" value="6m" />
        </Collapsible>
      </Example>
      <Example title="Nested" about="The one inside keeps its own color.">
        <Collapsible title="Service Alerts" color="#005195" open>
          <Collapsible title="Elevator out of service" size="sm">
            <Panel>Use the elevator at Belmont instead.</Panel>
          </Collapsible>
          <Collapsible title="Weekend track work" size="sm">
            <Panel>Trains run every 20 minutes.</Panel>
          </Collapsible>
        </Collapsible>
      </Example>
      <Example title="One at a time">
        <Collapsible title="Northbound" name="direction" open>
          <Panel>To Howard</Panel>
        </Collapsible>
        <Collapsible title="Southbound" name="direction">
          <Panel>To 95th/Dan Ryan</Panel>
        </Collapsible>
      </Example>
      <Example title="With state">
        <Text>It is {open ? "open" : "closed"}.</Text>
        <Collapsible title="All Stops" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
          <Panel>Howard, Jarvis, Morse, Loyola</Panel>
        </Collapsible>
      </Example>
    </Doc>
  );
};

export default Collapsibles;
