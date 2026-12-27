import { BarHeader, Button, ListRow, PageHeader, SectionHeader, Text, TextLink } from "../../src/index.js";
import { colorProps, Doc, Example } from "../docs.jsx";

const Headers = () => (
  <>
    <Doc
      name="PageHeader"
      about="The title at the top of a page, which is its `h1`."
      props={{
        title: ["ReactNode", "The title."],
        children: ["ReactNode", "Smaller lines below it."]
      }}
    >
      <Example title="Title only">
        <PageHeader title="Metra Train Tracker" />
      </Example>
      <Example title="With details">
        <PageHeader title="Metra Train Tracker">
          <Text>As of 11:43 AM</Text>
          <Text>
            Not made by Metra. <TextLink href="#PageHeader">About</TextLink>
          </Text>
        </PageHeader>
      </Example>
    </Doc>

    <Doc
      name="SectionHeader"
      about="The bar above a list."
      props={{
        level: ["1 to 6", "The element, `h1` to `h6`. 2 by default."],
        size: ['"sm" | "md"', "`sm` is for a list inside another one."],
        ...colorProps
      }}
    >
      <Example title="Above a list">
        <SectionHeader level={5} color="#c60c30">
          Red Line
        </SectionHeader>
        <ListRow title="Howard" value="4m" />
        <ListRow title="95th/Dan Ryan" value="6m" />
      </Example>
      <Example title="Sizes">
        <SectionHeader level={5}>Normal</SectionHeader>
        <SectionHeader level={6} size="sm">
          Small
        </SectionHeader>
      </Example>
    </Doc>

    <Doc
      name="BarHeader"
      about="Names what the page is about, such as a station or a train, with room for an action and details."
      props={{
        title: ["ReactNode", "The title."],
        action: ["ReactNode", "Shown on the right, usually an `IconButton` or a small `Button`."],
        level: ["1 to 6", "The element of the title, `h1` to `h6`. 2 by default."],
        children: ["ReactNode", "Lines below the title."],
        ...colorProps
      }}
    >
      <Example title="Title only">
        <BarHeader level={5} title="Fullerton" color="#c60c30" />
      </Example>
      <Example title="With an action">
        <BarHeader level={5} title="Fullerton" action={<Button size="sm">Edit</Button>} />
      </Example>
      <Example title="With details">
        <BarHeader level={5} title="Red Line Train #823" color="#c60c30">
          <Text>Next stop Fullerton in 2m</Text>
          <Text size="sm">As of 11:43 AM</Text>
        </BarHeader>
      </Example>
      <Example title="On a light color">
        <BarHeader level={5} title="Brightline #641" color="#ffe600" textColor="#000">
          <Text>To Orlando</Text>
        </BarHeader>
      </Example>
    </Doc>
  </>
);

export default Headers;
