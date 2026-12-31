import { Heading, Panel, Swatch, SwatchStrip, Text } from "../../src/index.js";
import { Doc, Example } from "../docs.jsx";

const Colors = () => (
  <>
    <Doc
      name="Swatch"
      about="A color with a caption below it, like a paint chip. Nothing is written on the color, so it can be any color."
      props={{
        color: ["string", "The color. Any CSS background works, including gradients."],
        size: ['"sm"', "A lower one."],
        children: ["ReactNode", "The caption. Without it, there is only the color."]
      }}
    >
      <Example title="With a caption">
        <Swatch color="#005195">
          <Heading level={3}>Metra Blue</Heading>
          <Text>#005195</Text>
        </Swatch>
      </Example>
      <Example title="Small">
        <Swatch size="sm" color="#c60c30">
          Red Line
        </Swatch>
      </Example>
      <Example title="Close to the background" about="A border keeps it visible.">
        <Swatch size="sm" color="#222">
          Almost the page
        </Swatch>
      </Example>
    </Doc>

    <Doc
      name="SwatchStrip"
      about="Several colors in one row. Point at one to see its name. The row never wraps, so the colors get narrower the more there are."
      props={{
        colors: ["{ color, name, label }[]", "The colors. `name` is the color itself by default, and `label` is a line below it."]
      }}
    >
      <Example title="With labels">
        <Panel>
          <SwatchStrip
            colors={[
              { color: "#c60c30", name: "Red Line", label: "Howard to 95th" },
              { color: "#00a1de", name: "Blue Line", label: "O'Hare to Forest Park" },
              { color: "#62361b", name: "Brown Line", label: "Kimball to the Loop" },
              { color: "#009b3a", name: "Green Line", label: "Harlem to Ashland" },
              { color: "#f9461c", name: "Orange Line", label: "Midway to the Loop" }
            ]}
          />
        </Panel>
      </Example>
      <Example title="Only colors">
        <Panel>
          <SwatchStrip colors={[{ color: "#005195" }, { color: "#ff974b" }, { color: "#222" }]} />
        </Panel>
      </Example>
    </Doc>
  </>
);

export default Colors;
