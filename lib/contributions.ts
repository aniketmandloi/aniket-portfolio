export type ContributionPeriod = {
  label: string;
  total: number;
  start: string;
  counts: number[];
  levels: number[];
};

const USERNAME = "aniketmandloi";
const FIRST_YEAR = 2021;

export async function getContributions(): Promise<ContributionPeriod[]> {
  const thisYear = new Date().getUTCFullYear();
  const years = Array.from(
    { length: thisYear - FIRST_YEAR + 1 },
    (_, i) => thisYear - i
  );

  const periods = await Promise.all([
    fetchPeriod("Last 12 months"),
    ...years.map((year) =>
      fetchPeriod(String(year), `?from=${year}-01-01&to=${year}-12-31`)
    ),
  ]);
  return periods.filter((period) => period !== null);
}

// GitHub's API needs a token for this, but the calendar on the public profile does not.
async function fetchPeriod(
  label: string,
  query = ""
): Promise<ContributionPeriod | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${USERNAME}/contributions${query}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(10_000) }
    );
    return res.ok ? parseCalendar(label, await res.text()) : null;
  } catch {
    return null;
  }
}

export function parseCalendar(
  label: string,
  html: string
): ContributionPeriod | null {
  const countById = new Map<string, number>();
  for (const [, id, count] of html.matchAll(
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g
  )) {
    countById.set(id, count === "No" ? 0 : Number(count.replace(/,/g, "")));
  }

  const today = new Date().toISOString().slice(0, 10);
  const days = [...html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)]
    .map(([tag]) => ({
      date: attribute(tag, "data-date"),
      level: Number(attribute(tag, "data-level")),
      count: countById.get(attribute(tag, "id")) ?? 0,
    }))
    .filter((day) => day.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (days.length === 0) return null;

  return {
    label,
    total: days.reduce((sum, day) => sum + day.count, 0),
    start: days[0].date,
    counts: days.map((day) => day.count),
    levels: days.map((day) => day.level),
  };
}

function attribute(tag: string, name: string) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "";
}
