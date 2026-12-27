import { useState } from "react";
import { BarButton, BarHeader, Button, IconButton, Input, Row } from "../../src/index.js";
import { colorProps, Doc, Example, linkProps } from "../docs.jsx";

const Buttons = () => {
  const [favorite, setFavorite] = useState(false);

  return (
    <>
      <Doc
        name="Button"
        about="A small button, as wide as its text."
        props={{
          variant: ['"outline" | "solid"', "`solid` is gray with a quieter outline. `outline` by default."],
          size: ['"sm" | "md"', "`sm` has smaller text."],
          fullWidth: ["boolean", "As wide as what it is in."],
          ...colorProps,
          ...linkProps
        }}
      >
        <Example title="Variants">
          <Row>
            <Button>Outline</Button>
            <Button variant="solid">Solid</Button>
          </Row>
        </Example>
        <Example title="Small">
          <Row>
            <Button size="sm">Outline</Button>
            <Button variant="solid" size="sm">
              Solid
            </Button>
          </Row>
        </Example>
        <Example title="Colors">
          <Row>
            <Button color="#005195">Blue</Button>
            <Button color="#29c233" textColor="#000">
              Green
            </Button>
            <Button variant="solid" color="#c60c30">
              Solid red
            </Button>
          </Row>
        </Example>
        <Example title="Disabled">
          <Row>
            <Button disabled>Outline</Button>
            <Button variant="solid" disabled>
              Solid
            </Button>
            <Button href="#Button" disabled>
              Link
            </Button>
          </Row>
        </Example>
        <Example title="Full width">
          <Button fullWidth>Show More Trains</Button>
        </Example>
        <Example title="Link">
          <Row>
            <Button href="#Button">All Lines</Button>
          </Row>
        </Example>
      </Doc>

      <Doc
        name="BarButton"
        about="A bar as wide as the page, for routes, stops and going back."
        props={{ ...colorProps, ...linkProps }}
      >
        <Example title="List of lines" about="Put them in a `Stack`, which leaves 4px between them.">
          <BarButton href="#BarButton" color="#c60c30">
            Red Line
          </BarButton>
          <BarButton href="#BarButton" color="#00a1de">
            Blue Line
          </BarButton>
          <BarButton href="#BarButton" color="#f9e300" textColor="#000">
            Yellow Line
          </BarButton>
        </Example>
        <Example title="Without a color">
          <BarButton>Go Back</BarButton>
          <BarButton disabled>Disabled</BarButton>
        </Example>
        <Example title="Beside an input" about="In a `Row` it is only as wide as its text.">
          <Row align="stretch">
            <Input variant="solid" size="sm" placeholder="Train number" aria-label="Train number" />
            <BarButton>Track Train</BarButton>
          </Row>
        </Example>
      </Doc>

      <Doc
        name="IconButton"
        about="An icon without a background, in the color of the text around it. The icon can be a character or an `svg`."
        props={{
          label: ["string", "Required. What screen readers say, and what is shown when pointing at it."],
          pressed: ["boolean", "For buttons that turn something on and off."],
          disabled: ["boolean", "Fades it and blocks clicks."]
        }}
      >
        <Example title="Icons">
          <Row>
            <IconButton label="Refresh">↻</IconButton>
            <IconButton label="Close">✕</IconButton>
            <IconButton label="Close" disabled>
              ✕
            </IconButton>
          </Row>
        </Example>
        <Example title="Toggle in a header">
          <BarHeader
            title="Fullerton"
            action={
              <IconButton label="Favorite" pressed={favorite} onClick={() => setFavorite(!favorite)}>
                {favorite ? "♥" : "♡"}
              </IconButton>
            }
            color="#c60c30"
          />
        </Example>
      </Doc>
    </>
  );
};

export default Buttons;
