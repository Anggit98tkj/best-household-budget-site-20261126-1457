// HomeLedger views: each route renders its own HTML from the state.
// Money is always shown with two decimals; bars show spent against budget.

import { CATEGORIES, MONTH_LABEL, goalPct } from './data.js';

export function money(n) {
  const value = Number(n);
  const formatted = Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (value < 0 ? '-$' : '$') + formatted;
}

export function categoryLabel(id) {
  if (id === 'income') return 'Income';
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

function bar(spent, budget) {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const cls = spent > budget ? 'over' : pct >= 80 ? 'amber' : '';
  return `<div class="bar"><i class="${cls}" style="width:${pct}%"></i></div>`;
}

function txRow(t) {
  const sign = t.type === 'income' ? '+' : '-';
  const cls = t.type === 'income' ? 'income' : 'expense';
  return `<tr><td class="date">${t.date.slice(5)}</td><td>${t.description}</td><td class="hide-m">${categoryLabel(t.category)}</td><td class="num ${cls}">${sign}${money(t.amount)}</td><td><button class="small" data-delete="${t.id}">Delete</button></td></tr>`;
}

export function dashboard(state, spent, totals) {
  const rows = CATEGORIES.map((c) => {
    const s = spent[c.id] || 0;
    const b = state.budgets[c.id] || 0;
    const left = b - s;
    return `<div class="bar-row"><div class="top"><b>${c.label}</b><span>${money(s)} of ${money(b)} &middot; ${left >= 0 ? money(left) + ' left' : money(Math.abs(left)) + ' over'}</span></div>${bar(s, b)}</div>`;
  }).join('');
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6).map(txRow).join('');
  const goals = state.goals.map((g) => {
    const pct = goalPct(g);
    return `<div class="goal"><div class="top"><b>${g.name}</b><span class="pct">${pct}%</span></div><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>${money(g.saved)} saved</span><span>Goal ${money(g.target)}</span></div></div>`;
  }).join('');
  const rate = totals.income > 0 ? Math.round(((totals.income - totals.spent) / totals.income) * 100) : 0;
  return `
<h1>November budget at a glance</h1>
<p class="lede">Income, spending and savings for ${MONTH_LABEL}. Add a transaction and every number on this page moves.</p>
<section class="cards">
  <div class="stat good"><div class="label">Income</div><div class="value">${money(totals.income)}</div><div class="note">Salary + freelance</div></div>
  <div class="stat"><div class="label">Spent</div><div class="value">${money(totals.spent)}</div><div class="note">Including savings transfer</div></div>
  <div class="stat ${totals.left >= 0 ? 'good' : 'warn'}"><div class="label">Left to spend</div><div class="value">${money(totals.left)}</div><div class="note">${rate}% of income kept</div></div>
  <div class="stat good"><div class="label">Savings rate</div><div class="value">${rate}%</div><div class="note">Left over after spending</div></div>
</section>
<div class="grid2">
  <section class="panel"><h2>Spending by category</h2>${rows}<p class="hint"><a href="#/budget">Set monthly budgets</a> to change the targets.</p></section>
  <section class="panel"><h2>Savings goals</h2>${goals}<p class="hint"><a href="#/goals">Open goals</a> to add money or start a new one.</p></section>
</div>
<section class="panel"><h2>Recent transactions</h2>
<table><thead><tr><th>Date</th><th>What</th><th class="hide-m">Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>${recent}</tbody></table>
<p class="hint"><a href="#/transactions">See all ${state.transactions.length} transactions</a> and add your own.</p></section>`;
}

export function transactionsPage(state) {
  const rows = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).map(txRow).join('');
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  return `
<h1>Transactions</h1>
<p class="lede">Every dollar in and out for ${MONTH_LABEL}. New entries save in this browser.</p>
<section class="panel"><h2>Add a transaction</h2>
<form class="add" id="add-tx">
  <label>Date <input type="date" name="date" value="2026-11-28" required></label>
  <label>What <input type="text" name="description" placeholder="e.g. Grocery run" required></label>
  <label>Category <select name="category">${options}<option value="income">Income</option></select></label>
  <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
  <label>Amount <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
  <button type="submit">Add</button>
</form></section>
<section class="panel"><h2>All ${state.transactions.length} transactions</h2>
<table><thead><tr><th>Date</th><th>What</th><th class="hide-m">Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>${rows}</tbody></table></section>`;
}

export function budgetPage(state, spent) {
  const cards = CATEGORIES.map((c) => {
    const s = spent[c.id] || 0;
    const b = state.budgets[c.id] || 0;
    const left = b - s;
    const tag = left < 0 ? '<span class="tag over">Over budget</span>' : left < b * 0.2 ? '<span class="tag warn">Almost spent</span>' : '<span class="tag">On track</span>';
    return `<div class="panel"><h2>${c.label} ${tag}</h2>
<div class="bar-row"><div class="top"><b>${money(s)} spent</b><span>Budget ${money(b)}</span></div>${bar(s, b)}</div>
<p>${left >= 0 ? money(left) + ' left this month.' : money(Math.abs(left)) + ' over budget this month.'}</p>
<form class="add" data-budget="${c.id}"><label>Monthly budget <input type="number" name="budget" min="0" step="1" value="${b}" required></label><button type="submit">Save</button></form></div>`;
  }).join('');
  const totalBudget = CATEGORIES.reduce((sum, c) => sum + (state.budgets[c.id] || 0), 0);
  const totalSpent = CATEGORIES.reduce((sum, c) => sum + (spent[c.id] || 0), 0);
  return `
<h1>Monthly budget</h1>
<p class="lede">Planned ${money(totalBudget)} for ${MONTH_LABEL}, spent ${money(totalSpent)} so far. Change any budget and the dashboard follows.</p>
<div class="grid2">${cards}</div>`;
}

export function goalsPage(state) {
  const cards = state.goals.map((g) => {
    const pct = goalPct(g);
    return `<div class="panel"><h2>${g.name}</h2>
<div class="goal"><div class="top"><b>${money(g.saved)} saved</b><span class="pct">${pct}%</span></div><div class="bar"><i style="width:${pct}%"></i></div><div class="top"><span>Goal ${money(g.target)}</span><span>${money(g.target - g.saved)} to go</span></div></div>
<form class="add" data-goal="${g.id}"><label>Add money <input type="number" name="amount" min="1" step="1" placeholder="50" required></label><button type="submit">Add to goal</button></form></div>`;
  }).join('');
  return `
<h1>Savings goals</h1>
<p class="lede">What the household is saving for, and how close each goal is. Money added here is saved in this browser.</p>
<div class="grid2">${cards}</div>
<section class="panel"><h2>Start a new goal</h2>
<form class="add" id="add-goal">
  <label>Goal name <input type="text" name="name" placeholder="e.g. Holiday gifts" required></label>
  <label>Target amount <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
  <button type="submit">Create goal</button>
</form></section>`;
}
