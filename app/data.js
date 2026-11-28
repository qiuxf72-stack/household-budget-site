// HomeBudget seed data and catalog.
// Every figure is a realistic household figure for June–November 2026.
// Amounts are US dollars. type is "expense" or "income".
// Rows are [date, description, category, amount, type].

export const FIRST_MONTH = '2026-06';
export const CURRENT_MONTH = '2026-11';

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1f6f4a', budget: 1850 },
  { id: 'groceries', name: 'Groceries', color: '#2ea36b', budget: 640 },
  { id: 'dining', name: 'Dining Out', color: '#d99a00', budget: 220 },
  { id: 'transport', name: 'Transport', color: '#4a7fb5', budget: 310 },
  { id: 'utilities', name: 'Utilities', color: '#7a5fb5', budget: 265 },
  { id: 'subscriptions', name: 'Subscriptions', color: '#b55a7a', budget: 86 },
  { id: 'health', name: 'Health', color: '#c25e3a', budget: 180 },
  { id: 'entertainment', name: 'Entertainment', color: '#3a9e9e', budget: 150 },
  { id: 'clothing', name: 'Clothing', color: '#8a6d3b', budget: 120 },
  { id: 'kids', name: 'Kids', color: '#6b8e23', budget: 240 },
  { id: 'pets', name: 'Pets', color: '#a0522d', budget: 75 },
  { id: 'savings', name: 'Savings', color: '#33413a', budget: 800 },
  { id: 'misc', name: 'Misc', color: '#8a94a6', budget: 100 },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', name: 'Salary' },
  { id: 'freelance', name: 'Freelance' },
];

export function categoryName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  if (c) return c.name;
  const i = INCOME_CATEGORIES.find((x) => x.id === id);
  return i ? i.name : id;
}

export function categoryColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#8a94a6';
}

const SEED_ROWS = [
  // ---- June 2026 ----
  ['2026-06-01', 'Rent — June', 'housing', 1850.00, 'expense'],
  ['2026-06-05', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-06-06', 'Weekly groceries — Market St', 'groceries', 148.20, 'expense'],
  ['2026-06-12', 'Electric bill', 'utilities', 121.40, 'expense'],
  ['2026-06-13', 'Weekly groceries — Market St', 'groceries', 132.75, 'expense'],
  ['2026-06-14', 'Freelance — logo project', 'freelance', 1200.00, 'income'],
  ['2026-06-15', 'Gas — Shell', 'transport', 46.10, 'expense'],
  ['2026-06-19', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-06-20', 'Weekly groceries — Market St', 'groceries', 161.90, 'expense'],
  ['2026-06-21', 'Dinner — Thai Garden', 'dining', 58.40, 'expense'],
  ['2026-06-25', 'Internet + phone', 'utilities', 117.00, 'expense'],
  ['2026-06-27', 'Weekly groceries — Market St', 'groceries', 139.55, 'expense'],
  ['2026-06-28', 'Transfer to savings', 'savings', 800.00, 'expense'],
  ['2026-06-29', 'Movie night', 'entertainment', 32.00, 'expense'],
  // ---- July 2026 ----
  ['2026-07-01', 'Rent — July', 'housing', 1850.00, 'expense'],
  ['2026-07-03', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-07-04', 'Weekly groceries — Market St', 'groceries', 152.30, 'expense'],
  ['2026-07-10', 'Electric bill', 'utilities', 138.90, 'expense'],
  ['2026-07-11', 'Weekly groceries — Market St', 'groceries', 144.60, 'expense'],
  ['2026-07-15', 'Freelance — website fixes', 'freelance', 980.00, 'income'],
  ['2026-07-17', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-07-18', 'Weekly groceries — Market St', 'groceries', 158.40, 'expense'],
  ['2026-07-19', 'Gas — Shell', 'transport', 48.75, 'expense'],
  ['2026-07-22', 'Dinner — Pizza Place', 'dining', 44.20, 'expense'],
  ['2026-07-25', 'Weekly groceries — Market St', 'groceries', 149.80, 'expense'],
  ['2026-07-26', 'Internet + phone', 'utilities', 117.00, 'expense'],
  ['2026-07-28', 'Transfer to savings', 'savings', 800.00, 'expense'],
  ['2026-07-30', 'Kids — summer camp fee', 'kids', 210.00, 'expense'],
  // ---- August 2026 ----
  ['2026-08-01', 'Rent — August', 'housing', 1850.00, 'expense'],
  ['2026-08-07', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-08-08', 'Weekly groceries — Market St', 'groceries', 155.10, 'expense'],
  ['2026-08-12', 'Electric bill', 'utilities', 146.20, 'expense'],
  ['2026-08-14', 'Freelance — brand guide', 'freelance', 1450.00, 'income'],
  ['2026-08-15', 'Weekly groceries — Market St', 'groceries', 147.85, 'expense'],
  ['2026-08-16', 'Gas — Shell', 'transport', 51.30, 'expense'],
  ['2026-08-21', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-08-22', 'Weekly groceries — Market St', 'groceries', 162.45, 'expense'],
  ['2026-08-23', 'Dinner — Sushi Bar', 'dining', 72.60, 'expense'],
  ['2026-08-25', 'Internet + phone', 'utilities', 117.00, 'expense'],
  ['2026-08-27', 'Weekly groceries — Market St', 'groceries', 151.20, 'expense'],
  ['2026-08-28', 'Transfer to savings', 'savings', 800.00, 'expense'],
  ['2026-08-29', 'Back-to-school clothes', 'clothing', 118.40, 'expense'],
  // ---- September 2026 ----
  ['2026-09-01', 'Rent — September', 'housing', 1850.00, 'expense'],
  ['2026-09-04', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-09-05', 'Weekly groceries — Market St', 'groceries', 149.90, 'expense'],
  ['2026-09-11', 'Electric bill', 'utilities', 129.60, 'expense'],
  ['2026-09-12', 'Weekly groceries — Market St', 'groceries', 141.25, 'expense'],
  ['2026-09-15', 'Freelance — slide deck', 'freelance', 1100.00, 'income'],
  ['2026-09-18', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-09-19', 'Weekly groceries — Market St', 'groceries', 156.70, 'expense'],
  ['2026-09-20', 'Gas — Shell', 'transport', 47.90, 'expense'],
  ['2026-09-24', 'Dinner — Burger Joint', 'dining', 39.80, 'expense'],
  ['2026-09-25', 'Internet + phone', 'utilities', 117.00, 'expense'],
  ['2026-09-26', 'Weekly groceries — Market St', 'groceries', 148.30, 'expense'],
  ['2026-09-28', 'Transfer to savings', 'savings', 800.00, 'expense'],
  ['2026-09-30', 'Pharmacy — prescriptions', 'health', 42.50, 'expense'],
  // ---- October 2026 ----
  ['2026-10-01', 'Rent — October', 'housing', 1850.00, 'expense'],
  ['2026-10-02', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-10-03', 'Weekly groceries — Market St', 'groceries', 153.60, 'expense'],
  ['2026-10-09', 'Electric bill', 'utilities', 118.30, 'expense'],
  ['2026-10-10', 'Weekly groceries — Market St', 'groceries', 146.15, 'expense'],
  ['2026-10-14', 'Freelance — newsletter design', 'freelance', 1320.00, 'income'],
  ['2026-10-16', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-10-17', 'Weekly groceries — Market St', 'groceries', 159.80, 'expense'],
  ['2026-10-18', 'Gas — Shell', 'transport', 49.40, 'expense'],
  ['2026-10-22', 'Dinner — Thai Garden', 'dining', 61.30, 'expense'],
  ['2026-10-25', 'Internet + phone', 'utilities', 117.00, 'expense'],
  ['2026-10-26', 'Weekly groceries — Market St', 'groceries', 150.45, 'expense'],
  ['2026-10-28', 'Transfer to savings', 'savings', 800.00, 'expense'],
  ['2026-10-31', 'Halloween costumes', 'kids', 68.00, 'expense'],
  // ---- November 2026 (current month, full detail) ----
  ['2026-11-01', 'Rent — November', 'housing', 1850.00, 'expense'],
  ['2026-11-02', 'Weekly groceries — Market St', 'groceries', 154.20, 'expense'],
  ['2026-11-03', 'Netflix', 'subscriptions', 15.49, 'expense'],
  ['2026-11-03', 'Spotify', 'subscriptions', 11.99, 'expense'],
  ['2026-11-04', 'Gas — Shell', 'transport', 48.20, 'expense'],
  ['2026-11-05', 'School lunch — November', 'kids', 120.00, 'expense'],
  ['2026-11-06', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-11-06', 'Lunch — Sandwich Shop', 'dining', 24.60, 'expense'],
  ['2026-11-07', 'Weekly groceries — Market St', 'groceries', 147.85, 'expense'],
  ['2026-11-08', 'Gym membership', 'subscriptions', 39.00, 'expense'],
  ['2026-11-09', 'Electric bill', 'utilities', 132.40, 'expense'],
  ['2026-11-10', 'Water bill', 'utilities', 48.10, 'expense'],
  ['2026-11-11', 'Pharmacy — prescriptions', 'health', 42.50, 'expense'],
  ['2026-11-12', 'Dinner — Thai Garden', 'dining', 58.40, 'expense'],
  ['2026-11-13', 'Weekly groceries — Market St', 'groceries', 161.30, 'expense'],
  ['2026-11-14', 'Freelance — product photos', 'freelance', 1450.00, 'income'],
  ['2026-11-14', 'Vet visit — Milo', 'pets', 68.00, 'expense'],
  ['2026-11-15', 'Internet', 'utilities', 65.00, 'expense'],
  ['2026-11-15', 'Phone plan', 'utilities', 52.00, 'expense'],
  ['2026-11-16', 'Movie night — cinema', 'entertainment', 28.00, 'expense'],
  ['2026-11-17', 'Kids shoes', 'clothing', 64.99, 'expense'],
  ['2026-11-18', 'Gas — Shell', 'transport', 51.30, 'expense'],
  ['2026-11-19', 'Dinner — Pizza Place', 'dining', 46.80, 'expense'],
  ['2026-11-20', 'Paycheck — Alex', 'salary', 2700.00, 'income'],
  ['2026-11-20', 'Weekly groceries — Market St', 'groceries', 158.90, 'expense'],
  ['2026-11-21', 'Swim lessons — November', 'kids', 95.00, 'expense'],
  ['2026-11-22', 'Pet food — Milo', 'pets', 42.00, 'expense'],
  ['2026-11-23', 'Amazon Prime', 'subscriptions', 14.99, 'expense'],
  ['2026-11-23', 'iCloud storage', 'subscriptions', 2.99, 'expense'],
  ['2026-11-24', 'Books — bookstore', 'entertainment', 19.99, 'expense'],
  ['2026-11-25', 'Dentist copay', 'health', 85.00, 'expense'],
  ['2026-11-26', 'Household — cleaning supplies', 'misc', 56.20, 'expense'],
  ['2026-11-27', 'Transfer to savings', 'savings', 800.00, 'expense'],
  ['2026-11-27', 'Weekly groceries — Market St', 'groceries', 143.75, 'expense'],
];

// The same five subscriptions recur every month; June–October list them here
// once instead of repeating the rows, with the same dates they fall on in
// November (Netflix and Spotify on the 3rd, gym on the 8th, Prime and iCloud
// on the 23rd). November carries them as explicit rows above.
const MONTHLY_RECURRING = [
  [3, 'Netflix', 'subscriptions', 15.49],
  [3, 'Spotify', 'subscriptions', 11.99],
  [8, 'Gym membership', 'subscriptions', 39.00],
  [23, 'Amazon Prime', 'subscriptions', 14.99],
  [23, 'iCloud storage', 'subscriptions', 2.99],
];

export function seedTransactions() {
  const rows = SEED_ROWS.map(([date, desc, category, amount, type], i) => ({
    id: `seed-${i + 1}`,
    date, desc, category, amount, type,
  }));
  let n = rows.length;
  for (const m of ['06', '07', '08', '09', '10']) {
    for (const [day, desc, category, amount] of MONTHLY_RECURRING) {
      n += 1;
      rows.push({ id: `seed-${n}`, date: `2026-${m}-${String(day).padStart(2, '0')}`, desc, category, amount, type: 'expense' });
    }
  }
  return rows.sort((a, b) => a.date.localeCompare(b.date) || a.desc.localeCompare(b.desc));
}

export function monthLabel(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

export function monthKeyOf(dateStr) {
  return dateStr.slice(0, 7);
}

export function monthKeys() {
  const keys = [];
  let [y, m] = FIRST_MONTH.split('-').map(Number);
  const [ey, em] = CURRENT_MONTH.split('-').map(Number);
  while (y < ey || (y === ey && m <= em)) {
    keys.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return keys;
}

export function shiftMonth(monthKey, delta) {
  const keys = monthKeys();
  const i = keys.indexOf(monthKey) + delta;
  return keys[Math.max(0, Math.min(keys.length - 1, i))];
}

export function fmtMoney(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtDate(dateStr) {
  const [, m, d] = dateStr.split('-').map(Number);
  return `${MONTH_NAMES[m - 1].slice(0, 3)} ${d}`;
}
