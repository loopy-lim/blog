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

export function measureRatios(
  before: string,
  after: string,
): { beforeRatio: number; afterRatio: number } | null {
  const from = amount(before);
  const to = amount(after);
  if (!from || !to || from.family !== to.family) return null;
  const maximum = Math.max(from.value, to.value);
  if (maximum <= 0) return null;
  return {
    beforeRatio: from.value / maximum,
    afterRatio: to.value / maximum,
  };
}
