/**
 * Fills in missing Arabic translations using the Claude API.
 *   ANTHROPIC_API_KEY=... npm run i18n:translate
 * Run it (locally or in the GitHub Action) after changing English content.
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const key = process.env.ANTHROPIC_API_KEY;
if (!key) {
  console.error("ANTHROPIC_API_KEY is not set.");
  process.exit(1);
}

execSync("npx tsx scripts/i18n.ts todo", { cwd: root, stdio: "inherit" });
const todoDir = path.join(root, "scripts/i18n/todo");
const files = fs.existsSync(todoDir) ? fs.readdirSync(todoDir).filter((f) => f.endsWith(".json")) : [];
if (!files.length) {
  console.log("Nothing to translate.");
  process.exit(0);
}

const SYSTEM = `You translate website copy for Top Tier Technical Services, a Dubai property maintenance company, from English to Modern Standard Arabic as read in the UAE.
Rules:
- Natural, trustworthy marketing/service copy; use the terms Dubai customers search for (e.g. صيانة المكيفات, السباكة, الكهرباء, الدهانات, النجارة, العزل المائي, سخانات المياه, صيانة الفلل, وسط مدينة دبي, دبي مارينا).
- Brand: "Top Tier Technical Services" = "توب تير للخدمات الفنية"; "Top Tier" = "توب تير"; "LLC" = "ذ.م.م".
- Keep placeholders like {service}, {area}, {name} exactly as written, and keep [[link text|/path]] markers: translate only the link text, never the path.
- Keep phone numbers, emails, licence numbers, person names and URLs unchanged. Do not invent facts or prices.
- Reply with ONLY a JSON object mapping each input key to its Arabic translation.`;

async function translateChunk(chunk: Record<string, string>) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key!, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-5-5",
      max_tokens: 16000,
      system: SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(chunk) }],
    }),
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as { content: { text: string }[] };
  const text = data.content.map((c) => c.text).join("");
  return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
}

const outDir = path.join(root, "scripts/i18n/out");
fs.mkdirSync(outDir, { recursive: true });
const outFiles: string[] = [];
for (const file of files) {
  const chunk = JSON.parse(fs.readFileSync(path.join(todoDir, file), "utf8"));
  console.log(`Translating ${file} (${Object.keys(chunk).length} strings)...`);
  const result = await translateChunk(chunk);
  const out = path.join(outDir, `api-${file}`);
  fs.writeFileSync(out, JSON.stringify(result, null, 1));
  outFiles.push(out);
}
execSync(`npx tsx scripts/i18n.ts merge ${outFiles.join(" ")}`, { cwd: root, stdio: "inherit" });
fs.rmSync(todoDir, { recursive: true, force: true });
