export interface MetricPreview {
  before: string;
  after: string;
  beforeRatio: number;
  afterRatio: number;
}

const unitValues: Record<string, { family: string; scale: number }> = {
  kb: { family: "memory", scale: 1e3 },
  mb: { family: "memory", scale: 1e6 },
  gb: { family: "memory", scale: 1e9 },
  tb: { family: "memory", scale: 1e12 },
  ms: { family: "time", scale: 0.001 },
  s: { family: "time", scale: 1 },
  m: { family: "time", scale: 60 },
  h: { family: "time", scale: 3600 },
  초: { family: "time", scale: 1 },
  분: { family: "time", scale: 60 },
  시간: { family: "time", scale: 3600 },
  "%": { family: "percent", scale: 1 },
};
const token = String.raw`\d+(?:\.\d+)?\s*(?:TB|GB|MB|KB|ms|시간|초|분|s|m|h|%)(?![A-Za-z])`;
const measurement = `${token}(?:\\s*${token})*`;
const comparison = new RegExp(
  `(${measurement})\\s*(?:→|->)\\s*(${measurement})`,
  "i",
);

function amount(label: string) {
  let family: string | undefined;
  let value = 0;
  for (const match of label.matchAll(
    /(\d+(?:\.\d+)?)\s*(TB|GB|MB|KB|ms|시간|초|분|s|m|h|%)/gi,
  )) {
    const unit = unitValues[match[2].toLowerCase()];
    if (!unit || (family && family !== unit.family)) return null;
    family = unit.family;
    value += Number(match[1]) * unit.scale;
  }
  return family && Number.isFinite(value) ? { family, value } : null;
}

// Use only an explicit before → after measurement from the Notion title.
export function getMetricPreview(title: string): MetricPreview | null {
  const match = title.match(comparison);
  if (!match) return null;
  const before = amount(match[1]);
  const after = amount(match[2]);
  if (!before || !after || before.family !== after.family) return null;
  const maximum = Math.max(before.value, after.value);
  if (maximum <= 0) return null;
  return {
    before: match[1].trim(),
    after: match[2].trim(),
    beforeRatio: before.value / maximum,
    afterRatio: after.value / maximum,
  };
}
