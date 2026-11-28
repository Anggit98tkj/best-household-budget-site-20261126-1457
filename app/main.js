// HomeLedger: a household budget book that runs from static files.
// Hash routes: #/ dashboard, #/transactions, #/budget, #/goals.
// State lives in localStorage under homeledger-v1; without it the seed data
// from data.js is used. window.__shotReady is false while a page renders
// and true once it is on screen, so a screenshot script knows when to capture.

import { BUDGETS, GOALS, TRANSACTIONS } from './data.js';
import { budgetPage, dashboard, goalsPage, transactionsPage } from './views.js';

const KEY = 'homeledger-v1';
const app = document.getElementById('app');

function freshState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...BUDGETS },
    goals: GOALS.map((g) => ({ ...g })),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions) || !parsed.budgets || !Array.isArray(parsed.goals)) return freshState();
    return parsed;
  } catch {
    return freshState();
  }
}

let state = loadState();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the page still works for this visit.
  }
}

function spentByCategory() {
  const out = {};
  for (const t of state.transactions) {
    if (t.type === 'expense') out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

function totals() {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (t.type === 'income') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, left: income - spent };
}

function route() {
  // Match the first path segment exactly, so a hash like #/transactions
  // opens that page and a longer one like #/transactionsXYZ falls back
  // to the dashboard instead of opening the wrong page.
  const segment = (location.hash || '#/').replace(/^#\//, '').split('/')[0];
  if (segment === 'transactions' || segment === 'budget' || segment === 'goals') return segment;
  return 'dashboard';
}

function render() {
  window.__shotReady = false;
  const spent = spentByCategory();
  const r = route();
  if (r === 'transactions') app.innerHTML = transactionsPage(state);
  else if (r === 'budget') app.innerHTML = budgetPage(state, spent);
  else if (r === 'goals') app.innerHTML = goalsPage(state);
  else app.innerHTML = dashboard(state, spent, totals());
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === (r === 'dashboard' ? '' : r));
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-delete]');
  if (!button) return;
  state.transactions = state.transactions.filter((t) => t.id !== button.dataset.delete);
  save();
  render();
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'add-tx') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    const type = data.get('type') === 'income' ? 'income' : 'expense';
    // Keep category and type consistent: income always sits in the income
    // category, and an expense can never land there (it would vanish from
    // the budget bars, which only list the spending categories).
    let category = String(data.get('category') || 'groceries');
    if (type === 'income') category = 'income';
    else if (category === 'income') category = 'groceries';
    state.transactions.push({
      id: 'u' + Date.now().toString(36),
      date: String(data.get('date') || '2026-11-28'),
      description: String(data.get('description') || '').trim() || 'Untitled',
      category,
      amount,
      type,
    });
    save();
    render();
    return;
  }
  if (form.id === 'add-goal') {
    const data = new FormData(form);
    const target = Number(data.get('target'));
    if (!Number.isFinite(target) || target <= 0) return;
    state.goals.push({
      id: 'g' + Date.now().toString(36),
      name: String(data.get('name') || '').trim() || 'New goal',
      target,
      saved: 0,
    });
    save();
    render();
    return;
  }
  if (form.dataset.budget) {
    const value = Number(new FormData(form).get('budget'));
    if (Number.isFinite(value) && value >= 0) {
      state.budgets[form.dataset.budget] = value;
      save();
      render();
    }
    return;
  }
  if (form.dataset.goal) {
    const value = Number(new FormData(form).get('amount'));
    if (Number.isFinite(value) && value > 0) {
      const goal = state.goals.find((g) => g.id === form.dataset.goal);
      if (goal) {
        goal.saved += value;
        save();
        render();
      }
    }
  }
});

window.addEventListener('hashchange', render);
render();
