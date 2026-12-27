import { createHash } from "node:crypto";
import { readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";

const directory = new URL("../assets/live-signal/", import.meta.url);
const readme = new URL("../README.md", import.meta.url);
const original = readFileSync(readme, "utf8");
const section = /<!-- live-signal:start -->[\s\S]*?<!-- live-signal:end -->/;
const current = original.match(section)?.[0];
if (!current) throw new Error("Missing Live Signal markers in README.md");

const svg = readFileSync(new URL("contribution-stats.svg", directory), "utf8").replaceAll("\r\n", "\n");
const description = svg.match(/<desc id="desc">([^<]+)<\/desc>/)?.[1];
if (!description) throw new Error("Missing contribution stats description");

// A new filename bypasses both jsDelivr's branch cache and GitHub's image proxy.
const version = createHash("sha256").update(svg).digest("hex").slice(0, 16);
const filename = `contribution-stats-${version}.svg`;
const src = `https://cdn.jsdelivr.net/gh/jonxsong/jonxsong@main/assets/live-signal/${filename}`;
const replacement = [
  "<!-- live-signal:start -->",
  `<picture><img width="600" src="${src}" alt="${description.replaceAll('"', "&quot;")}" /></picture>`,
  "<!-- live-signal:end -->",
].join(original.includes("\r\n") ? "\r\n" : "\n");

writeFileSync(new URL(filename, directory), svg);
writeFileSync(readme, original.replace(section, () => replacement));

// Keep the previous version available to readers with a cached README.
if (!current.includes(filename)) {
  for (const file of readdirSync(directory)) {
    if (/^contribution-stats-[0-9a-f]{16}\.svg$/.test(file) && file !== filename && !current.includes(file)) {
      unlinkSync(new URL(file, directory));
    }
  }
}
