import { Checkbox, Field, Input, Row, Select, Stack } from "../../src/index.js";
import { Doc, Example } from "../docs.jsx";

const control = {
  variant: ['"outline" | "solid"', "`solid` is gray with a quieter outline. `outline` by default."],
  size: ['"sm" | "md"', "`sm` has smaller text."],
  disabled: ["boolean", "Fades it and blocks changes."]
};

const Forms = () => (
  <>
    <Doc
      name="Input"
      about="A native `input`, so `type`, `value`, `onChange` and the rest work as usual. Put it in a `Field`, or give it an `aria-label`."
      props={control}
    >
      <Example title="Variants">
        <Row>
          <Input placeholder="Outline" aria-label="Outline" />
          <Input variant="solid" placeholder="Solid" aria-label="Solid" />
        </Row>
      </Example>
      <Example title="Small">
        <Row>
          <Input size="sm" placeholder="Outline" aria-label="Small outline" />
          <Input size="sm" variant="solid" placeholder="Solid" aria-label="Small solid" />
        </Row>
      </Example>
      <Example title="Types">
        <Field label="Number">
          <Input type="number" min={1} defaultValue={12} />
        </Field>
        <Field label="Date">
          <Input type="date" defaultValue="2026-12-26" />
        </Field>
        <Field label="Time">
          <Input type="time" defaultValue="11:43" />
        </Field>
      </Example>
      <Example title="Disabled">
        <Row>
          <Input defaultValue="Train #2016" aria-label="Train" disabled />
        </Row>
      </Example>
    </Doc>

    <Doc name="Select" about="A native `select` that looks like an `Input`." props={control}>
      <Example title="Variants">
        <Row>
          <Select aria-label="Line">
            <option>Red Line</option>
            <option>Blue Line</option>
          </Select>
          <Select variant="solid" aria-label="Direction">
            <option>Northbound</option>
            <option>Southbound</option>
          </Select>
        </Row>
      </Example>
      <Example title="Small and disabled">
        <Row>
          <Select size="sm" aria-label="Small">
            <option>Small</option>
          </Select>
          <Select size="sm" variant="solid" aria-label="Disabled" disabled>
            <option>Disabled</option>
          </Select>
        </Row>
      </Example>
      <Example title="Groups">
        <Field label="Station">
          <Select>
            <optgroup label="Red Line">
              <option>Belmont</option>
              <option>Fullerton</option>
            </optgroup>
            <optgroup label="Blue Line">
              <option>Logan Square</option>
            </optgroup>
          </Select>
        </Field>
      </Example>
    </Doc>

    <Doc
      name="Checkbox"
      about="Only the box, a native `input`. A `Field` gives it a label that can be clicked too. It has no props of its own."
    >
      <Example title="With labels">
        <Field label="Show scheduled trains">
          <Checkbox defaultChecked />
        </Field>
        <Field label="Show cancelled trains">
          <Checkbox />
        </Field>
      </Example>
      <Example title="Disabled">
        <Field label="Show live trains">
          <Checkbox defaultChecked disabled />
        </Field>
      </Example>
    </Doc>

    <Doc
      name="Field"
      about="The label of whatever control is inside it. No `id` or `htmlFor` is needed."
      props={{
        label: ["ReactNode", "The text."],
        stacked: ["boolean", "Puts the label above the control, which gets as wide as it can."],
        size: ['"sm" | "md"', "`sm` has a smaller label. The control has its own `size`."]
      }}
    >
      <Example title="Beside">
        <Field label="Line">
          <Select>
            <option>Red Line</option>
            <option>Blue Line</option>
          </Select>
        </Field>
      </Example>
      <Example title="Stacked">
        <Field label="Train number" stacked>
          <Input />
        </Field>
      </Example>
      <Example title="Small">
        <Stack gap={8}>
          <Field label="Beside" size="sm">
            <Input size="sm" type="number" defaultValue={4} />
          </Field>
          <Field label="Stacked and solid" size="sm" stacked>
            <Input size="sm" variant="solid" />
          </Field>
        </Stack>
      </Example>
      <Example title="Long label" about="The label wraps, and the control keeps its size.">
        <Field label="Minutes before a train leaves that you want to be notified">
          <Input type="number" min={1} defaultValue={12} />
        </Field>
      </Example>
    </Doc>
  </>
);

export default Forms;
