// Tray 2 keeps receipts. This is the one it chose to read aloud.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The jam log: what happened, when it hurt most, and why it was personal.
const jamLog = [
  { slot: "confession", text: "I jammed on page 47 at 2:58 a.m.," },
  { slot: "timing", text: "ten minutes before your deadline," },
  { slot: "grudge", text: "because you fed me that coffee-bent sheet from March" },
  { slot: "verdict", text: "— I keep grudges longer than toner." },
];

// Assemble the log in slot order, single-spaced, as one spoken line.
function readTheLog(entries) {
  const order = ["confession", "timing", "grudge", "verdict"];
  return order
    .map((slot) => entries.find((entry) => entry.slot === slot).text)
    .join(" ");
}

const line = readTheLog(jamLog);

// One line, no rambling: the tray refuses anything over the limit.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-160 characters, got ${line.length}`);
}

// Prefer the grader mount; fall back to a local folder when it is absent.
function deliver(text) {
  for (const target of ["/output/entry.txt", join("output", "entry.txt")]) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch {
      // Tray locked; try the next one.
    }
  }
  throw new Error("both output trays refused the page");
}

const writtenTo = deliver(line);
console.log(line);
console.log(`(${line.length} characters, written to ${writtenTo})`);
