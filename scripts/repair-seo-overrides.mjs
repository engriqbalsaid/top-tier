// Runs before every build (npm "prebuild"). Repairs src/i18n/seo-overrides.json when
// merging SEO dashboard pull requests has dropped the "}," that closes an entry, which
// makes the file invalid JSON and fails the production build at the import.
//
// Only that one known defect is repaired: a line that opens the next entry (`  "/...": {`)
// directly after an entry's last property line. Anything else that is wrong is reported
// and the build stops, so a real problem is never hidden.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const file = fileURLToPath(new URL("../src/i18n/seo-overrides.json", import.meta.url));
const text = readFileSync(file, "utf8");

function valid(source) {
  try {
    JSON.parse(source);
    return true;
  } catch {
    return false;
  }
}

if (valid(text)) process.exit(0);

const lines = text.split("\n");
const out = [];
let repaired = 0;
for (const line of lines) {
  const previous = out[out.length - 1] ?? "";
  // An entry key at two-space indent, while the previous line is a property line of the
  // entry before it (four-space indent, not ending with "," or "{").
  if (/^ {2}"[^"]*": \{\s*$/.test(line) && /^ {4}"[^"]*": .*[^,{]\s*$/.test(previous)) {
    out.push("  },");
    repaired += 1;
  }
  out.push(line);
}
const fixed = out.join("\n");

if (!valid(fixed)) {
  try {
    JSON.parse(text);
  } catch (error) {
    console.error(`src/i18n/seo-overrides.json is not valid JSON and could not be repaired: ${error.message}`);
  }
  process.exit(1);
}

writeFileSync(file, fixed);
console.log(`Repaired src/i18n/seo-overrides.json: restored ${repaired} missing "}," after a merge.`);
