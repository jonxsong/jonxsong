import { readFileSync, writeFileSync } from "node:fs";
import { repositories } from "./contributors.mjs";

const columns = 3;
const badgeBase = "https://cdn.jsdelivr.net/gh/jonxsong/jonxsong@main/assets/badges";
// The README gets narrower again when GitHub adds the profile sidebar at 768px.
const narrow = "(max-width: 550px), (min-width: 768px) and (max-width: 850px)";
const readme = new URL("../README.md", import.meta.url);
const original = readFileSync(readme, "utf8");
const newline = original.includes("\r\n") ? "\r\n" : "\n";
const section = /<!-- contributions:start -->[\s\S]*?<!-- contributions:end -->/;
if (!section.test(original)) throw new Error("Missing contribution markers in README.md");

function escapeXml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function badge({
  name, fullName = name, accent, icon, viewBox = "0 0 24 24",
  iconColor = "#FFFFFF", lightIconColor = "#1F2328",
}) {
  // Only the logo has a viewBox so the outer badge can reflow at its displayed size.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" role="img" aria-labelledby="title">
  <title id="title">${escapeXml(fullName)}</title>
  <style>
    .panel { width: calc(100% - 2px) }
    @media (prefers-color-scheme: light) {
      g > .panel { fill: none; stroke: #D1D9E0 }
      :root > text { fill: #1F2328 }
      .mark { color: ${lightIconColor} }
    }
    @media (min-height: 40px) {
      .mark { transform: translate(calc(50% - 9px), 5px) }
      text { transform: translate(50%, 37px); text-anchor: middle; font: 11px Arial, sans-serif }
    }
    @media (max-width: 91px) { text { font-size: 10px } }
    @media (max-width: 81px) { text { font-size: 9px } }
  </style>
  <clipPath id="edge"><rect class="panel" x="1" width="150" height="100%" rx="5"/></clipPath>
  <g clip-path="url(#edge)">
    <rect class="panel" x="1" width="150" height="100%" rx="5" fill="#0B1220" stroke="#2D394B" stroke-width="2"/>
    <rect x="1" width="3" height="100%" fill="${accent}"/>
  </g>
  <g class="mark" color="${iconColor}" transform="translate(14 8)">
    <svg width="18" height="18" viewBox="${viewBox}">${icon}
    </svg>
  </g>
  <text transform="translate(41 21)" font-family="Verdana, Arial, sans-serif" font-size="12" fill="#F4F7FC">${escapeXml(name)}</text>
</svg>
`;
}

const seen = new Set();
for (const { id } of repositories) {
  if (!/^[a-z0-9-]+$/.test(id) || seen.has(id)) throw new Error(`Invalid or duplicate badge ID: ${id}`);
  seen.add(id);
}

const lines = [
  "<!-- contributions:start -->",
  "<p>",
  `<picture><img src="${badgeBase}/open-source-contributions.svg" width="464" alt="Open source contributions" /></picture><br />`,
];
for (const [index, repo] of repositories.entries()) {
  const { id, name, fullName = name, href } = repo;
  if (index && index % columns === 0) lines.push("<br />");
  const file = `contributor-${id}.svg`;
  const src = `${badgeBase}/${file}`;
  writeFileSync(new URL(`./assets/badges/${file}`, readme), badge(repo));
  lines.push(
    `<a href="${escapeXml(href)}"><picture>` +
    `<source media="${narrow}" width="32%" height="44" srcset="${src}" />` +
    `<img src="${src}" width="152" height="34" alt="${escapeXml(fullName)}" /></picture></a>`
  );
}
lines.push("</p>", "<!-- contributions:end -->");
writeFileSync(readme, original.replace(section, () => lines.join(newline)));
