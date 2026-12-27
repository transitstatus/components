import { Code, Heading, Panel, Text, TextLink } from "../../src/index.js";
import { Doc, Example } from "../docs.jsx";

const Texts = () => (
  <>
    <Doc
      name="Heading"
      about="A heading without a background. For the title of a page or a list, use one of the headers instead."
      props={{
        level: ["1 to 6", "The element, `h1` to `h6`. 2 by default."],
        size: ["1 to 6", "Looks like this level instead, without changing the element."]
      }}
    >
      <Example title="Levels">
        <Heading level={1}>Level 1</Heading>
        <Heading level={2}>Level 2</Heading>
        <Heading level={3}>Level 3</Heading>
        <Heading level={4}>Level 4</Heading>
        <Heading level={5}>Level 5</Heading>
        <Heading level={6}>Level 6</Heading>
      </Example>
      <Example title="Different size" about="Keeps the order of headings right for screen readers, whatever they look like.">
        <Heading level={4} size={1}>
          An h4 as large as an h1
        </Heading>
        <Heading level={4} size={5}>
          An h4 as small as an h5
        </Heading>
      </Example>
    </Doc>

    <Doc
      name="Text"
      about="A paragraph. It takes its color from what it is in, so it can be read on any bar."
      props={{
        size: ['"sm" | "lg"', "Smaller or larger than the text around it."],
        struck: ["boolean", "Draws a red line through it, for what was cancelled."],
        as: ["component | string", "The element, `p` by default."]
      }}
    >
      <Example title="Sizes">
        <Text size="lg">Large text</Text>
        <Text>Normal text</Text>
        <Text size="sm">Small text</Text>
      </Example>
      <Example title="Struck">
        <Text struck>Scheduled for 11:43 AM</Text>
      </Example>
      <Example title="Inside a line" about="As a `span`, for only a part of the text.">
        <Text>
          Arrives at{" "}
          <Text as="span" struck>
            11:43 AM
          </Text>{" "}
          11:51 AM
        </Text>
      </Example>
      <Example title="In a colored panel">
        <Panel color="#ffe600" textColor="#000">
          <Text>The text is black here, like the panel's.</Text>
        </Panel>
      </Example>
    </Doc>

    <Doc
      name="TextLink"
      about="An underlined link in the color of its text."
      props={{
        external: ["boolean", "Opens in a new tab."],
        as: ["component | string", "Renders this instead, such as a router's `Link`."]
      }}
    >
      <Example title="In a sentence">
        <Text>
          See <TextLink href="#TextLink">all stations</TextLink> on this line.
        </Text>
      </Example>
      <Example title="External">
        <Text>
          Made for{" "}
          <TextLink external href="https://transitstat.us">
            Transitstat.us
          </TextLink>
        </Text>
      </Example>
    </Doc>

    <Doc name="Code" about="Inline code. It has no props of its own.">
      <Example title="In a sentence">
        <Text>
          Set <Code>narrow</Code> to limit the width.
        </Text>
      </Example>
    </Doc>
  </>
);

export default Texts;
