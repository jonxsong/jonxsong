import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

// GitHub's image proxy encodes #still into its URL, so SVG :target never sees it.
// Keep the drawing in SVG attributes and reserve the style block for motion.
const projects = new URL("../assets/projects/", import.meta.url);
const stills = new URL("still/", projects);
mkdirSync(stills, { recursive: true });

for (const file of readdirSync(projects).filter(name => name.endsWith(".svg"))) {
  const svg = readFileSync(new URL(file, projects), "utf8");
  const still = svg
    .replace(/ *<style>[\s\S]*?<\/style>\r?\n/g, "")
    .replace(/ style="animation-delay:[^"]*"/g, "");
  if (/<animate|<set\b|\banimation\s*:/.test(still)) {
    throw new Error(`Unexpected motion in ${file}`);
  }
  writeFileSync(new URL(file, stills), still);
}
