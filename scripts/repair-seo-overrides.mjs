// Runs before every build (npm "prebuild"). Repairs src/i18n/seo-overrides.json when
// merging SEO dashboard pull requests has dropped the "}," that closes an entry, which
// makes the file invalid JSON and fails the production build at the import.
//
// Two known merge defects are repaired: a missing "}," between multi-line entries, and, in
// the one-entry-per-line format, entry lines left without their leading ", " with pages
// listed twice. Anything else that is wrong is reported and the build stops, so a real
// problem is never hidden.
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
let fixed = out.join("\n");

// Second known defect, in the one-entry-per-line format (`, "/path": {...}`): a merge keeps
// both sides, leaving entry lines without the leading ", " and the same page listed twice.
// Each line is a complete entry, so the file is rebuilt from them. Where a page is listed
// more than once, the line further down the file (the newer side of the merge) is kept.
let deduplicated = 0;
if (!valid(fixed)) {
  const entryLines = lines.slice(1).filter((line) => line.trim() !== "" && line.trim() !== "}");
  const entries = new Map();
  let parsedAll = entryLines.length > 0;
  for (const line of entryLines) {
    const body = line.replace(/^\s*,?\s*/, "");
    let entry;
    try {
      entry = JSON.parse(`{${body}}`);
    } catch {
      parsedAll = false;
      break;
    }
    for (const [key, value] of Object.entries(entry)) {
      if (entries.has(key)) {
        entries.delete(key);
        deduplicated += 1;
      }
      entries.set(key, value);
    }
  }
  if (parsedAll && lines[0].trim() === "{") {
    const rebuilt = [...entries].map(([key, value], i) => `${i === 0 ? "  " : ", "}${JSON.stringify(key)}: ${JSON.stringify(value)}`);
    fixed = `{\n${rebuilt.join("\n")}\n}\n`;
    repaired = entryLines.length;
  }
}

if (!valid(fixed)) {
  try {
    JSON.parse(text);
  } catch (error) {
    console.error(`src/i18n/seo-overrides.json is not valid JSON and could not be repaired: ${error.message}`);
  }
  process.exit(1);
}

writeFileSync(file, fixed);
console.log(
  deduplicated
    ? `Repaired src/i18n/seo-overrides.json: rebuilt ${repaired} entry lines after a merge, keeping the newer of ${deduplicated} duplicate page(s).`
    : `Repaired src/i18n/seo-overrides.json: restored ${repaired} missing "}," after a merge.`,
);
