// Every component with its variations. The sections are in sections/, and plain.html has the markup without React.
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "../src/styles/index.css";
import { Page, PageHeader, Text, TextLink } from "../src/index.js";
import "./demo.css";
import { idOf, Section } from "./docs.jsx";
import Basics from "./sections/basics.jsx";
import Buttons from "./sections/buttons.jsx";
import Charts from "./sections/charts.jsx";
import Collapsibles from "./sections/collapsibles.jsx";
import Colors from "./sections/colors.jsx";
import Forms from "./sections/forms.jsx";
import Headers from "./sections/headers.jsx";
import Layouts from "./sections/layouts.jsx";
import Rows from "./sections/rows.jsx";
import Stats from "./sections/stats.jsx";
import Texts from "./sections/text.jsx";
import Trips from "./sections/trips.jsx";
import { docsIn } from "./sources.js";

const repo = "https://github.com/piemadd/transitstatus-components";

// `file` is the section's file name, which is where its list of components comes from
const sections = [
  { file: "basics", title: "Basics", Docs: Basics },
  { file: "text", title: "Text styles", Docs: Texts },
  { file: "buttons", title: "Buttons", Docs: Buttons },
  { file: "headers", title: "Headers", Docs: Headers },
  { file: "layouts", title: "Layouts", Docs: Layouts },
  { file: "rows", title: "List rows", Docs: Rows },
  { file: "forms", title: "Forms", Docs: Forms },
  { file: "collapsibles", title: "Collapsible sections", Docs: Collapsibles },
  { file: "trips", title: "Trips and stations", Docs: Trips },
  { file: "stats", title: "Stats", Docs: Stats },
  { file: "colors", title: "Colors", Docs: Colors },
  {
    file: "charts",
    title: "Charts",
    Docs: Charts,
    about:
      "Point at a chart, tap it or use the arrow keys to see its values. All numbers are made up. Names in the code such as `months` and `users` come from demo/data.js in the repository."
  }
];

const Demo = () => {
  // the browser looks for the #link before there is anything on the page
  useEffect(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(), []);

  return (
    <Page>
      <PageHeader title="Transitstatus Components">
        <Text>Version 0.2.0</Text>
        <Text>
          The Transitstat.us look as React components. There is also a page{" "}
          <TextLink href="/demo/plain.html">without React</TextLink>, and the code is{" "}
          <TextLink external href={repo}>
            on GitHub
          </TextLink>
          .
        </Text>
      </PageHeader>

      <nav className="contents" aria-label="Contents">
        {sections.map(({ file, title }) => (
          <p key={file}>
            {[title, ...docsIn(file)].map((name) => (
              <TextLink key={name} href={`#${idOf(name)}`}>
                {name}
              </TextLink>
            ))}
          </p>
        ))}
      </nav>

      {sections.map(({ file, title, about, Docs }) => (
        <Section key={file} title={title} about={about}>
          <Docs />
        </Section>
      ))}
    </Page>
  );
};

createRoot(document.getElementById("root")).render(<Demo />);
