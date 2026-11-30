import { writeFileSync } from "node:fs";

const username = process.env.GITHUB_USERNAME || "jonxsong";
const token = process.env.GITHUB_TOKEN;
const timeZone = "America/Los_Angeles";
const dateParts = new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "2-digit", day: "2-digit", timeZone,
}).formatToParts(new Date());
const { year, month, day } = Object.fromEntries(dateParts.map(({ type, value }) => [type, value]));
const today = `${year}-${month}-${day}`;

if (!token) throw new Error("GITHUB_TOKEN is required to read the GitHub contribution calendar.");

async function fetchJson(url, options) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`${new URL(url).hostname} returned HTTP ${response.status}.`);
  return response.json();
}

const calendarQuery = `
  query YearToDate($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar { totalContributions }
      }
    }
  }
`;

const streakUrl = new URL("https://streak-stats.demolab.com/");
streakUrl.search = new URLSearchParams({ user: username, type: "json", timezone: timeZone });

// Limit the total to one calendar year and keep the existing lifetime streak data.
const [calendar, streaks] = await Promise.all([
  fetchJson("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: calendarQuery,
      variables: { login: username, from: `${year}-01-01T00:00:00Z`, to: `${today}T23:59:59Z` },
    }),
  }),
  fetchJson(streakUrl),
]);

const total = calendar.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions;
const { currentStreak, longestStreak } = streaks;
const values = [total, currentStreak?.length, longestStreak?.length];
if (calendar.errors?.length || values.some((value) => !Number.isSafeInteger(value) || value < 0)) {
  throw new Error("Contribution data is incomplete. The previous card was kept.");
}

function formatDay(day) {
  const date = new Date(`${day}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: date.getUTCFullYear() === Number(year) ? undefined : "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatStreak({ length, start, end }) {
  if (length === 0) return "0 days";
  if (start === end) return formatDay(start);
  return `${formatDay(start)} – ${formatDay(end)}`;
}

function formatDays(length) {
  return `${length} ${length === 1 ? "day" : "days"}`;
}

const labels = ["Total Contributions", "Current Streak", "Longest Streak"];
const ranges = [`Jan 1, ${year} – Present`, formatStreak(currentStreak), formatStreak(longestStreak)];
const colors = ["#F2F5FC", "#2DD4BF", "#A8BDFF"];
const columns = values.map((value, index) => `
    <g transform="translate(${100 + index * 200} 0)">
      <text y="36" font-size="15" font-weight="600" fill="#C6D1E4">${labels[index]}</text>
      <text y="80" font-size="32" font-weight="700" fill="${colors[index]}">${value.toLocaleString("en-US")}</text>
      <text y="109" font-size="12" fill="#A5B1C6">${ranges[index]}</text>
    </g>`).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="136" viewBox="0 0 600 136" role="img" aria-labelledby="title desc">
  <title id="title">GitHub contribution stats</title>
  <desc id="desc">${total} contributions since January 1, ${year}. Current streak: ${formatDays(currentStreak.length)}. Longest streak: ${formatDays(longestStreak.length)}.</desc>
  <rect x=".5" y=".5" width="599" height="135" rx="14" fill="#0B1220" stroke="#293951"/>
  <path d="M200 23v90m200-90v90" fill="none" stroke="#293951"/>
  <g text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif">${columns}
  </g>
</svg>\n`;

writeFileSync(new URL("../assets/live-signal/contribution-stats.svg", import.meta.url), svg, "utf8");
console.log(`Updated GitHub contribution stats for ${year}.`);
