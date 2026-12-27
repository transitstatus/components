// The code shown under each example is cut out of the section files, so it's always what is really being shown.
// That needs an <Example title="…"> and its </Example> to be on lines of their own, and a plain string as the title.
const files = import.meta.glob("./sections/*.jsx", { query: "?raw", import: "default", eager: true });

const tags = /<Doc\s+name="([^"]+)"|<Example\s+title="([^"]+)"[^>]*>\n([\s\S]*?)\n\s*<\/Example>/g;

const dedent = (code) => {
  const lines = code.split("\n");
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return lines.map((line) => line.slice(indent)).join("\n");
};

const codes = {};
const names = {};
for (const [path, file] of Object.entries(files)) {
  const section = path.match(/(\w+)\.jsx$/)[1];
  names[section] = [];
  for (const [, doc, title, code] of file.matchAll(tags)) {
    if (doc) names[section].push(doc);
    else codes[`${names[section].at(-1)}/${title}`] = dedent(code);
  }
}

/** The names of everything a section file documents, in order. */
export const docsIn = (section) => names[section];

export const codeOf = (doc, title) => {
  const code = codes[`${doc}/${title}`];
  if (!code) throw new Error(`Found no code for the example "${title}" of ${doc}`);
  return code;
};
