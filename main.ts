import fs from "node:fs";
import path from "node:path";

// Persona: the adult child visiting their parents, where "relaxing at home"
// quietly turns into unpaid tech support. The printer filing a complaint
// gives the joke a specific, slightly put-upon voice instead of a generic
// vacation template, while "Out till Monday" keeps it a believable
// auto-reply that reads instantly on a phone screen.
const line =
  "Out till Monday: visiting my parents, where I'm unpaid tech support and their printer has filed a formal complaint.";

try {
  fs.mkdirSync(path.dirname("/output/entry.txt"), { recursive: true });
  fs.writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  const fallback = path.join(import.meta.dirname, "output", "entry.txt");
  fs.mkdirSync(path.dirname(fallback), { recursive: true });
  fs.writeFileSync(fallback, line, "utf8");
}

console.log(line);
