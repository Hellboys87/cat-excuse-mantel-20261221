// Cat excuse entry: emits the one-liner to the make.fun output folder.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Fallback used only if entry.txt is missing next to this file.
const fallbackLine =
  "I didn't knock Grandma's vase off the mantel — it leaned at me first. I just let gravity finish the fight it started.";

function loadLine(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const entryPath = path.join(here, "entry.txt");
  if (!existsSync(entryPath)) {
    return fallbackLine;
  }
  try {
    const text = readFileSync(entryPath, "utf8").trim();
    return text.length > 0 ? text : fallbackLine;
  } catch {
    return fallbackLine;
  }
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, "entry.txt");
  writeFileSync(outputPath, loadLine().trim() + "\n", "utf8");
}

main();
