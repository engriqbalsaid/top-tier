/**
 * Apply English copy edits and keep the Arabic in step.
 *
 *   npx tsx scripts/copy-edit.ts <edits.json>
 *
 * edits.json maps the current English text to its replacement:
 *   { "Old sentence.": "New sentence." }
 * or, when the Arabic should change too:
 *   { "Old sentence.": { "en": "New sentence.", "ar": "الجملة الجديدة." } }
 *
 * Every occurrence of the old text inside a string literal under src/ (except
 * src/i18n) is replaced. The Arabic translation moves from the old text's key to
 * the new one (or is replaced by "ar"), so the edit never shows up as untranslated.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { hashText } from "../src/i18n/hash";

type Edit = string | { en: string; ar?: string };

const root = join(__dirname, "..");
const arPath = join(root, "src/i18n/ar.json");
const edits: Record<string, Edit> = JSON.parse(readFileSync(process.argv[2], "utf8"));
const ar: Record<string, string> = JSON.parse(readFileSync(arPath, "utf8"));

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "i18n" ? [] : walk(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

const files = walk(join(root, "src")).map((path) => ({ path, text: readFileSync(path, "utf8"), changed: false }));
let applied = 0;
const missing: string[] = [];

for (const [oldText, edit] of Object.entries(edits)) {
  const newText = typeof edit === "string" ? edit : edit.en;
  // The text as it appears inside a double-quoted TS string literal.
  const literal = (s: string) => JSON.stringify(s).slice(1, -1);
  let found = 0;
  for (const file of files) {
    for (const [from, to] of [
      [`"${literal(oldText)}"`, `"${literal(newText)}"`],
      [`\`${oldText}\``, `\`${newText}\``],
    ]) {
      const parts = file.text.split(from);
      if (parts.length > 1) {
        found += parts.length - 1;
        file.text = parts.join(to);
        file.changed = true;
      }
    }
  }
  if (!found) {
    missing.push(oldText);
    continue;
  }
  applied++;
  const arabic = typeof edit === "string" ? undefined : edit.ar;
  const previous = ar[hashText(oldText)];
  if (arabic ?? previous) ar[hashText(newText)] = (arabic ?? previous)!;
}

for (const file of files) if (file.changed) writeFileSync(file.path, file.text);
const sorted = Object.fromEntries(Object.entries(ar).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(arPath, JSON.stringify(sorted, null, 1) + "\n");
console.log(`applied ${applied} of ${Object.keys(edits).length} edits`);
if (missing.length) console.log(`not found (${missing.length}):\n  ` + missing.join("\n  "));
