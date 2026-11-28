// HomeBudget app — store, router and actions.
// Data lives in localStorage under STORAGE_KEY; first visit seeds the sample household.
import { CATEGORIES, CURRENT_MONTH, FIRST_MONTH, fmtMoney, monthLabel, seedTransactions, shiftMonth } from './data.js';
import { renderDashboard, renderTransactions, renderBudgets, renderReports } from './views.js';
import { totalsFor } from './charts.js';

const STORAGE_KEY = 'homebudget-v1';

const store = {
  transactions: [],
  budgets: {},
  month: CURRENT_MONTH,
  filter: { category: '', type: '' },
  formType: 'expense',
};

function defaultBudgets() {
  const b = {};
  for (const c of CATEGORIES) b[c.id] = c.budget;
  return b;
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!Array.isArray(data.transactions)) return false;
    store.transactions = data.transactions;
    store.budgets = { ...defaultBudgets(), ...(data.budgets || {}) };
    store.month = typeof data.month === 'string' ? data.month : CURRENT_MONTH;
    return true;
  } catch {
    return false;
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    transactions: store.transactions,
    budgets: store.budgets,
    month: store.month,
  }));
}

function seed() {
  store.transactions = seedTransactions();
  store.budgets = defaultBudgets();
  store.month = CURRENT_MONTH;
  save();
}

if (!load()) seed();

const viewEl = document.getElementById('view');
const monthLabelEl = document.getElementById('month-label');
const monthPrev = document.getElementById('month-prev');
const monthNext = document.getElementById('month-next');
const footerStats = document.getElementById('footer-stats');

function route() {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/budgets')) return 'budgets';
  if (hash.startsWith('#/reports')) return 'reports';
  return 'dashboard';
}

function render() {
  const page = route();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
  monthLabelEl.textContent = monthLabel(store.month);
  monthPrev.disabled = store.month <= FIRST_MONTH;
  monthNext.disabled = store.month >= CURRENT_MONTH;

  if (page === 'transactions') viewEl.innerHTML = renderTransactions(store, store.filter);
  else if (page === 'budgets') viewEl.innerHTML = renderBudgets(store);
  else if (page === 'reports') viewEl.innerHTML = renderReports(store);
  else viewEl.innerHTML = renderDashboard(store);

  const all = totalsFor(store.transactions);
  footerStats.textContent = `${store.transactions.length} transactions · ${fmtMoney(all.income)} earned · ${fmtMoney(all.spending)} spent (Jun–Nov 2026)`;

  // Default the add-form date to the last day of the viewed month.
  const dateInput = document.getElementById('f-date');
  if (dateInput && !dateInput.value) {
    const [y, m] = store.month.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    dateInput.value = `${store.month}-${String(Math.min(lastDay, 27)).padStart(2, '0')}`;
  }
}

function setFormType(type) {
  store.formType = type;
  const expenseBtn = document.getElementById('type-expense');
  const incomeBtn = document.getElementById('type-income');
  const category = document.getElementById('f-category');
  if (!expenseBtn || !incomeBtn || !category) return;
  expenseBtn.className = type === 'expense' ? 'on-expense' : '';
  incomeBtn.className = type === 'income' ? 'on-income' : '';
  category.innerHTML = type === 'income' ? category.dataset.income : category.dataset.expense;
}

function setMonth(delta) {
  store.month = shiftMonth(store.month, delta);
  save();
  render();
}

monthPrev.addEventListener('click', () => setMonth(-1));
monthNext.addEventListener('click', () => setMonth(1));
window.addEventListener('hashchange', render);

viewEl.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'set-type') {
    event.preventDefault();
    setFormType(target.dataset.type);
  }

  if (action === 'delete-tx') {
    const id = target.dataset.id;
    const tx = store.transactions.find((t) => t.id === id);
    if (tx && window.confirm(`Delete "${tx.desc}" (${fmtMoney(tx.amount)})?`)) {
      store.transactions = store.transactions.filter((t) => t.id !== id);
      save();
      render();
    }
  }

  if (action === 'save-budget') {
    const input = document.getElementById(`budget-${target.dataset.cat}`);
    const value = Math.max(0, Math.round(Number(input.value) || 0));
    store.budgets[target.dataset.cat] = value;
    save();
    render();
  }

  if (action === 'export-data') {
    const blob = new Blob([JSON.stringify({
      exportedAt: new Date().toISOString(),
      transactions: store.transactions,
      budgets: store.budgets,
    }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'homebudget-data.json';
    a.click();
    URL.revokeObjectURL(a.href);
    const msg = document.getElementById('data-msg');
    if (msg) { msg.textContent = 'Exported homebudget-data.json.'; msg.className = 'form-msg ok'; }
  }

  if (action === 'reset-data') {
    if (window.confirm('Reset to the sample household data? Your changes will be lost.')) {
      seed();
      render();
    }
  }

  if (action === 'clear-data') {
    if (window.confirm('Clear ALL data? This removes every transaction and budget.')) {
      store.transactions = [];
      store.budgets = defaultBudgets();
      save();
      render();
    }
  }
});

viewEl.addEventListener('change', (event) => {
  const target = event.target;
  if (target.dataset.action === 'filter') {
    store.filter.category = document.getElementById('filter-category').value;
    store.filter.type = document.getElementById('filter-type').value;
    render();
  }
});

viewEl.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id !== 'add-form') return;
  const msg = document.getElementById('form-msg');
  const desc = document.getElementById('f-desc').value.trim();
  const amount = Number(document.getElementById('f-amount').value);
  const date = document.getElementById('f-date').value;
  const category = document.getElementById('f-category').value;
  if (!desc || !(amount > 0) || !date || !category) {
    msg.textContent = 'Fill in a description, a date, a category and an amount over $0.';
    msg.className = 'form-msg err';
    return;
  }
  const id = `user-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  store.transactions.push({ id, date, desc, category, amount: Math.round(amount * 100) / 100, type: store.formType });
  save();
  render();
  const after = document.getElementById('form-msg');
  if (after) {
    after.textContent = `Added “${desc}” — ${fmtMoney(amount)} (${store.formType}).`;
    after.className = 'form-msg ok';
  }
});

render();
