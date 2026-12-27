// What the sections are written with: a Doc for each component, with Examples inside.
import { createContext, useContext } from "react";
import { Code, Heading, SectionHeader, Stack, Table, Text, TextLink } from "../src/index.js";
import { codeOf } from "./sources.js";

export const idOf = (name) => name.replaceAll(" ", "-");

// `code` between backticks
const Words = ({ children }) =>
  children.split("`").map((part, i) => (i % 2 ? <Code key={i}>{part}</Code> : part));

export const Section = ({ title, about, children }) => (
  <Stack as="section" gap={8} id={idOf(title)} className="section">
    <SectionHeader color="#005195">{title}</SectionHeader>
    {about ? (
      <Text>
        <Words>{about}</Words>
      </Text>
    ) : null}
    {children}
  </Stack>
);

const DocName = createContext("");

/**
 * `props` is `{ name: [type, description] }`, and `also` names another Doc whose props work here too. `code` is for what can't
 * be shown as an Example.
 */
export const Doc = ({ name, about, props, kind = "Prop", also, code, children }) => (
  <DocName.Provider value={name}>
    <Stack as="section" gap={8} id={idOf(name)} className="doc">
      <SectionHeader level={3} size="sm">
        <a className="doc__link" href={`#${idOf(name)}`}>
          {name}
        </a>
      </SectionHeader>
      <Text>
        <Words>{about}</Words>
      </Text>
      {code ? <Snippet>{code}</Snippet> : null}
      {children ? <div className="doc__examples">{children}</div> : null}
      {props ? (
        <Table className="doc__props">
          <thead>
            <tr>
              <th scope="col">{kind}</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(props).map(([prop, [type, description]]) => (
              <tr key={prop}>
                <th scope="row">
                  <Code>{prop}</Code>
                  <span className="doc__type">
                    {type.startsWith("#") ? <i style={{ background: type }} /> : null}
                    {type}
                  </span>
                </th>
                <td>
                  <Words>{description}</Words>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : null}
      {also ? (
        <Text>
          Everything under <TextLink href={`#${idOf(also)}`}>{also}</TextLink> works here too.
        </Text>
      ) : null}
    </Stack>
  </DocName.Provider>
);

/** `wide` is for what needs more than half of the page. */
export const Example = ({ title, about, wide, children }) => {
  const code = codeOf(useContext(DocName), title);
  return (
    <div className={wide ? "example example--wide" : "example"}>
      <Heading level={4}>{title}</Heading>
      {about ? (
        <Text size="sm">
          <Words>{about}</Words>
        </Text>
      ) : null}
      <Stack className="example__result">{children}</Stack>
      <details className="example__code">
        <summary>Code</summary>
        <Snippet>{code}</Snippet>
      </details>
    </div>
  );
};

const Snippet = ({ children }) => (
  <pre className="snippet" tabIndex={0}>
    <code>{children}</code>
  </pre>
);

// ---- props that several components share

export const colorProps = {
  color: ["string", "The background. Any CSS background works, including gradients."],
  textColor: ["string", "The text. White by default, so pass it for light backgrounds."]
};

export const linkProps = {
  href: ["string", "Makes it a link."],
  as: ["component | string", "Renders this instead, such as a router's `Link`. Its props can be passed too."],
  disabled: ["boolean", "Fades it, and blocks clicks and the Tab key. Works for links too."]
};
