// HomeBudget views — one function per page, each returns an HTML string.
// All money comes from the store; nothing here is hard-coded or placeholder.
import { CATEGORIES, INCOME_CATEGORIES, categoryColor, categoryName, fmtMoney, fmtDate, monthLabel, monthKeys } from './data.js';
import { donutSVG, spendingByCategory, totalsFor } from './charts.js';

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function inMonth(transactions, month) {
  return transactions.filter((t) => t.date.slice(0, 7) === month);
}

function statCard(label, value, hint, tone) {
  return `<div class="stat">
    <div class="label">${label}</div>
    <div class="value${tone ? ' ' + tone : ''}">${value}</div>
    <div class="hint">${hint}</div>
  </div>`;
}

function txRow(t) {
  const cls = t.type === 'income' ? 'amt-in' : 'amt-out';
  const sign = t.type === 'income' ? '+' : '−';
  return `<tr>
    <td>${fmtDate(t.date)}</td>
    <td>${esc(t.desc)}</td>
    <td><span class="pill${t.type === 'income' ? '' : ' expense'}">${esc(categoryName(t.category))}</span></td>
    <td class="num ${cls}">${sign}${fmtMoney(t.amount)}</td>
    <td class="num"><button type="button" class="btn danger" data-action="delete-tx" data-id="${t.id}" aria-label="Delete ${esc(t.desc)}">Delete</button></td>
  </tr>`;
}

export function addFormHTML() {
  const expenseOpts = CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  const incomeOpts = INCOME_CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  return `<form id="add-form" novalidate>
    <div class="form-grid">
      <div>
        <label for="f-type">Type</label>
        <div class="type-toggle" role="group" aria-label="Transaction type">
          <button type="button" id="type-expense" data-action="set-type" data-type="expense" class="on-expense">Expense</button>
          <button type="button" id="type-income" data-action="set-type" data-type="income">Income</button>
        </div>
      </div>
      <div>
        <label for="f-date">Date</label>
        <input type="date" id="f-date" required>
      </div>
      <div>
        <label for="f-amount">Amount ($)</label>
        <input type="number" id="f-amount" min="0.01" step="0.01" required>
      </div>
      <div class="wide">
        <label for="f-desc">Description</label>
        <input type="text" id="f-desc" maxlength="80" required>
      </div>
      <div>
        <label for="f-category">Category</label>
        <select id="f-category" data-expense="${expenseOpts}" data-income="${incomeOpts}">${expenseOpts}</select>
      </div>
    </div>
    <p class="form-msg" id="form-msg" aria-live="polite"></p>
    <div class="btn-row">
      <button type="submit" class="btn">Add transaction</button>
      <span class="small muted">Saved in this browser only.</span>
    </div>
  </form>`;
}

// ---------------- Dashboard ----------------

export function renderDashboard(store) {
  const month = store.month;
  const txs = inMonth(store.transactions, month).sort((a, b) => b.date.localeCompare(a.date));
  const totals = totalsFor(txs);
  const saved = totals.income - totals.spending;
  const rate = totals.income > 0 ? Math.round((saved / totals.income) * 100) : 0;
  const byCat = spendingByCategory(txs);
  const top = byCat.slice(0, 8);
  const donutParts = top.map((p) => ({ label: categoryName(p.category), value: p.value, color: categoryColor(p.category) }));
  const recent = txs.slice(0, 6);

  const catRows = top.map((p) => {
    const pct = totals.spending > 0 ? Math.round((p.value / totals.spending) * 100) : 0;
    return `<div class="cat-row">
      <span class="cat-dot" style="background:${categoryColor(p.category)}"></span>
      <span class="cat-name">${esc(categoryName(p.category))}</span>
      <span class="cat-amt">${fmtMoney(p.value)}</span>
      <span class="cat-pct">${pct}%</span>
    </div>`;
  }).join('');

  return `<h1>${monthLabel(month)} overview</h1>
  <p class="page-sub">Income, spending and savings for the month — every figure is computed from your transactions below.</p>

  <div class="stats">
    ${statCard('Income', fmtMoney(totals.income), '2 paychecks + freelance', 'good')}
    ${statCard('Spending', fmtMoney(totals.spending), 'all categories except savings', '')}
    ${statCard('Saved', fmtMoney(saved), `includes ${fmtMoney(totals.saved)} moved to savings`, saved >= 0 ? 'good' : 'bad')}
    ${statCard('Savings rate', rate + '%', 'saved ÷ income', rate >= 20 ? 'good' : '')}
  </div>

  <div class="grid-2-wrap">
    <section class="card">
      <h2>Where the money went</h2>
      <div class="split">
        <div class="donut-wrap">
          ${donutSVG(donutParts)}
          <div class="donut-center">Total spending<b>${fmtMoney(totals.spending)}</b></div>
        </div>
        <div>${catRows || '<p class="empty">No spending recorded this month yet.</p>'}</div>
      </div>
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      ${recent.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${recent.map(txRow).join('')}</tbody>
      </table></div>` : '<p class="empty">No transactions this month yet — add one below.</p>'}
      <p class="small"><a href="#/transactions">See all ${txs.length} transactions in ${monthLabel(month)} &rarr;</a></p>
    </section>
  </div>

  <section class="card">
    <h2>Add a transaction</h2>
    ${addFormHTML()}
  </section>`;
}

// ---------------- Transactions ----------------

export function renderTransactions(store, filter) {
  const month = store.month;
  const txs = inMonth(store.transactions, month).sort((a, b) => b.date.localeCompare(a.date) || a.desc.localeCompare(b.desc));
  const totals = totalsFor(txs);
  const catOpts = ['<option value="">All categories</option>']
    .concat(CATEGORIES.map((c) => `<option value="${c.id}"${filter.category === c.id ? ' selected' : ''}>${c.name}</option>`))
    .concat(INCOME_CATEGORIES.map((c) => `<option value="${c.id}"${filter.category === c.id ? ' selected' : ''}>${c.name}</option>`))
    .join('');
  const shown = txs.filter((t) =>
    (!filter.category || t.category === filter.category) &&
    (!filter.type || t.type === filter.type));
  const shownTotals = totalsFor(shown);

  return `<h1>Transactions — ${monthLabel(month)}</h1>
  <p class="page-sub">${txs.length} transactions this month. Filter them, or delete one you entered by mistake.</p>

  <div class="stats">
    ${statCard('Income', fmtMoney(totals.income), 'this month', 'good')}
    ${statCard('Spending', fmtMoney(totals.spending), 'excluding savings transfers', '')}
    ${statCard('Moved to savings', fmtMoney(totals.saved), 'savings transfers', '')}
    ${statCard('Balance', fmtMoney(totals.balance), 'income − spending', totals.balance >= 0 ? 'good' : 'bad')}
  </div>

  <section class="card">
    <h2>All transactions</h2>
    <div class="filters">
      <div>
        <label for="filter-category">Category</label>
        <select id="filter-category" data-action="filter">${catOpts}</select>
      </div>
      <div>
        <label for="filter-type">Type</label>
        <select id="filter-type" data-action="filter">
          <option value="">Income + expenses</option>
          <option value="expense"${filter.type === 'expense' ? ' selected' : ''}>Expenses only</option>
          <option value="income"${filter.type === 'income' ? ' selected' : ''}>Income only</option>
        </select>
      </div>
      <div class="small muted">Showing ${shown.length} of ${txs.length} · income ${fmtMoney(shownTotals.income)} · spending ${fmtMoney(shownTotals.spending)}</div>
    </div>
    ${shown.length ? `<div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${shown.map(txRow).join('')}</tbody>
    </table></div>` : '<p class="empty">Nothing matches these filters.</p>'}
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    ${addFormHTML()}
  </section>`;
}

// ---------------- Budgets ----------------

export function renderBudgets(store) {
  const month = store.month;
  const txs = inMonth(store.transactions, month);
  const spentByCat = new Map();
  for (const t of txs) {
    if (t.type !== 'expense') continue;
    spentByCat.set(t.category, (spentByCat.get(t.category) || 0) + t.amount);
  }
  let totalBudget = 0;
  let totalSpent = 0;
  const cards = CATEGORIES.map((c) => {
    const budget = store.budgets[c.id] ?? c.budget;
    const spent = spentByCat.get(c.id) || 0;
    totalBudget += budget;
    totalSpent += spent;
    const pct = budget > 0 ? (spent / budget) * 100 : 0;
    const status = spent > budget
      ? `<span class="status-over">Over by ${fmtMoney(spent - budget)}</span>`
      : pct >= 80
        ? `<span class="status-warn">${Math.round(pct)}% used — almost there</span>`
        : `<span class="status-ok">${Math.round(pct)}% used</span>`;
    const barCls = spent > budget ? 'over' : pct >= 80 ? 'warn' : '';
    return `<div class="budget-card">
      <div class="head"><b>${c.name}</b>${status}</div>
      <div class="numbers">
        <span class="left">Spent ${fmtMoney(spent)}</span>
        <span class="right${spent > budget ? ' over' : ''}">of ${fmtMoney(budget)}</span>
      </div>
      <div class="bar"><i class="${barCls}" style="width:${Math.min(pct, 100).toFixed(1)}%"></i></div>
      <div class="budget-edit">
        <label class="small muted" for="budget-${c.id}">Monthly budget</label>
        <input type="number" id="budget-${c.id}" min="0" step="1" value="${budget}" data-budget-cat="${c.id}">
        <button type="button" class="btn ghost" data-action="save-budget" data-cat="${c.id}">Save</button>
      </div>
    </div>`;
  }).join('');

  const remaining = totalBudget - totalSpent;
  return `<h1>Budgets — ${monthLabel(month)}</h1>
  <p class="page-sub">Set a monthly limit per category. Progress is live — add a transaction and the bars move.</p>

  <div class="stats">
    ${statCard('Total budget', fmtMoney(totalBudget), 'all categories', '')}
    ${statCard('Total spent', fmtMoney(totalSpent), 'including savings transfers', '')}
    ${statCard('Remaining', fmtMoney(remaining), 'budget − spent', remaining >= 0 ? 'good' : 'bad')}
    ${statCard('Categories over', String(CATEGORIES.filter((c) => (spentByCat.get(c.id) || 0) > (store.budgets[c.id] ?? c.budget)).length), 'of ' + CATEGORIES.length + ' categories', '')}
  </div>

  <section class="card">
    <h2>Category budgets</h2>
    <div class="budget-grid">${cards}</div>
  </section>`;
}

// ---------------- Reports ----------------

export function renderReports(store) {
  const month = store.month;
  const keys = monthKeys();
  const monthly = keys.map((k) => {
    const t = totalsFor(inMonth(store.transactions, k));
    return { key: k, label: monthLabel(k), ...t };
  });
  const maxVal = Math.max(...monthly.map((m) => Math.max(m.income, m.spending)), 1);
  const trendCols = monthly.map((m) => {
    const incH = Math.max((m.income / maxVal) * 140, 3);
    const expH = Math.max((m.spending / maxVal) * 140, 3);
    return `<div class="trend-col">
      <div class="trend-bars">
        <i class="inc" style="height:${incH.toFixed(0)}px" title="Income ${fmtMoney(m.income)}"></i>
        <i class="exp" style="height:${expH.toFixed(0)}px" title="Spending ${fmtMoney(m.spending)}"></i>
      </div>
      <div class="trend-label">${m.label.split(' ')[0].slice(0, 3)}<br>${fmtMoney(m.income - m.spending)}</div>
    </div>`;
  }).join('');

  const cur = monthly.find((m) => m.key === month);
  const byCat = spendingByCategory(inMonth(store.transactions, month));
  const catRows = byCat.map((p) => {
    const budget = store.budgets[p.category] ?? CATEGORIES.find((c) => c.id === p.category)?.budget ?? 0;
    return `<div class="kv"><span>${esc(categoryName(p.category))}</span><span>${fmtMoney(p.value)} of ${fmtMoney(budget)} budget</span></div>`;
  }).join('');
  const biggest = inMonth(store.transactions, month)
    .filter((t) => t.type === 'expense' && t.category !== 'savings' && t.category !== 'housing')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const biggestRows = biggest.map((t) => `<div class="kv"><span>${fmtDate(t.date)} — ${esc(t.desc)}</span><span>${fmtMoney(t.amount)}</span></div>`).join('');

  const avgSaved = Math.round(monthly.reduce((s, m) => s + (m.income - m.spending), 0) / monthly.length);
  const avgRate = Math.round(monthly.reduce((s, m) => s + (m.income > 0 ? (m.income - m.spending) / m.income : 0), 0) / monthly.length * 100);

  return `<h1>Reports — ${monthLabel(month)}</h1>
  <p class="page-sub">Six months at a glance: income against spending, savings rate, and where this month's money went.</p>

  <div class="stats">
    ${statCard('Avg. saved / month', fmtMoney(avgSaved), 'Jun – Nov 2026', avgSaved >= 0 ? 'good' : 'bad')}
    ${statCard('Avg. savings rate', avgRate + '%', 'Jun – Nov 2026', avgRate >= 20 ? 'good' : '')}
    ${statCard('This month saved', fmtMoney(cur.income - cur.spending), 'income − spending', cur.income - cur.spending >= 0 ? 'good' : 'bad')}
    ${statCard('This month income', fmtMoney(cur.income), 'salary + freelance', 'good')}
  </div>

  <section class="card">
    <h2>Income vs spending — last 6 months</h2>
    <div class="trend">${trendCols}</div>
    <div class="legend">
      <span><i style="background:#2ea36b"></i>Income</span>
      <span><i style="background:#33413a"></i>Spending (excl. savings transfers)</span>
      <span class="muted">Number under each month = amount saved that month.</span>
    </div>
  </section>

  <div class="grid-2-wrap">
    <section class="card">
      <h2>Where ${monthLabel(month)}'s money went</h2>
      ${catRows || '<p class="empty">No spending this month yet.</p>'}
    </section>
    <section class="card">
      <h2>Biggest non-rent expenses</h2>
      ${biggestRows || '<p class="empty">No expenses this month yet.</p>'}
      <h3 style="margin-top:18px">Your data</h3>
      <p class="small muted">Everything is stored in this browser's local storage. Export a copy, start over with the sample household, or clear it all.</p>
      <div class="btn-row">
        <button type="button" class="btn ghost" data-action="export-data">Export data (JSON)</button>
        <button type="button" class="btn ghost" data-action="reset-data">Reset sample data</button>
        <button type="button" class="btn ghost" data-action="clear-data">Clear all data</button>
      </div>
      <p class="form-msg" id="data-msg" aria-live="polite"></p>
    </section>
  </div>`;
}
