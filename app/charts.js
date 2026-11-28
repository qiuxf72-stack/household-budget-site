// HomeBudget charts — plain SVG, no libraries, no network.
// donutSVG(parts) builds a donut chart from [{label, value, color}].

export function donutSVG(parts, size = 220) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const circumference = 2 * Math.PI * r;
  if (total <= 0) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="No spending yet">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e2e8e2" stroke-width="26" />
      <text x="${cx}" y="${cy}" text-anchor="middle" font-size="14" fill="#5d6d62">No data</text>
    </svg>`;
  }
  let offset = 0;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const len = Math.max(frac * circumference - 2, 0.5);
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="26"
      stroke-dasharray="${len.toFixed(2)} ${(circumference - len).toFixed(2)}"
      stroke-dashoffset="${(-offset).toFixed(2)}" />`;
    offset += frac * circumference;
    return el;
  }).join('\n      ');
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#edf1ed" stroke-width="26" />
      ${arcs}
    </svg>`;
}

// Sum expenses per category for a list of transactions (savings transfer excluded).
export function spendingByCategory(transactions, exclude = ['savings']) {
  const map = new Map();
  for (const t of transactions) {
    if (t.type !== 'expense') continue;
    if (exclude.includes(t.category)) continue;
    map.set(t.category, (map.get(t.category) || 0) + t.amount);
  }
  return [...map.entries()]
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value);
}

export function totalsFor(transactions) {
  let income = 0;
  let spending = 0;
  let saved = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else if (t.category === 'savings') saved += t.amount;
    else spending += t.amount;
  }
  return { income, spending, saved, balance: income - spending };
}
