# SpendMonth — Personal Monthly Expense Tracker

A frontend-only website for tracking personal income and expenses across a month. All data stays in memory for the browser session. Refreshing the page resets the app to its sample data.

This document is the project brief and the build plan. Each phase is small enough to implement and check before moving on.

## 1. Purpose

Help one person, ليلى, see for any chosen month:

- how much money came in
- how much money went out
- what is left (income − expenses)
- where the money sits: cash, bank, and credit-card debt
- which categories used the money, and what share of each budget is used
- which recurring bills are still unpaid
- which categories are over their monthly budget

The project is for an accounting course. The accounting ideas it should show are classification (categories), recording (transactions), budgeting (limit vs actual), reporting (monthly totals and a running balance), and the difference between spending money and moving it between accounts.

## 2. Scope

**In scope**

- One person. No login, no roles, no approval.
- Multiple months in memory, with a month switcher.
- Income, expense, and transfer transactions.
- Three accounts: cash, bank, and credit card. The card is a debt.
- Categories and a monthly budget per expense category.
- Recurring bills that count only after their payment is recorded.
- One pending charge, included in the totals before it settles.
- A savings goal measured against the bank balance.
- Dashboard, transaction list, budget screen, and a month summary.
- Sample data for ليلى loaded when the page opens. The visible UI is Arabic.

**Out of scope**

- Backend, database, user accounts, and file uploads.
- Saving after refresh. Data lives in JavaScript variables only.
- Bank connections, receipts as images, shared households, and multi-currency conversion.
- Business expenses, employees, managers, and journal posting.

## 3. Suggested stack

One folder of static files:

- `index.html` — page structure
- `styles.css` — layout and visual design
- `app.js` — data, calculations, and screen updates

No build step and no server. Open `index.html` in a browser. React is acceptable later if the course requires it; the phases below do not depend on a framework.

## 4. Screens

The app has a top bar with the app name, a month selector, and four views.

### This month

The home view for the selected month.

- Three totals: income, expenses, left over.
- Left over is income minus expenses. A negative result means the month spent more than it earned. Transfers are not part of either total.
- Four account figures: cash on hand, bank balance, credit-card debt, and net worth (cash + bank − debt).
- A short note when a charge is still pending. Pending charges stay inside the expense total, the card debt, and the net.
- An emergency-fund bar: bank balance compared with a 10,000 target.
- The month’s recurring bills. A paid bill shows its payment date. An unpaid bill has **Record payment**, which adds the expense on the bill’s due day.
- A list of expense categories showing budget, spent, remaining, and percent used.
- A category is marked over budget when spent is greater than budget. The percent can pass 100.
- The four latest transactions for the month.

### Transactions

- All transactions for the selected month, newest date first.
- Filters: all, income only, expense only, transfers only, or one category.
- A form to add a transaction:
  - date (must fall inside the selected month)
  - type: income, expense, or transfer
  - for income and expense: category (list depends on type) and payment account (cash, bank, or credit card)
  - for a transfer: from account and to account, which must be different. Category and payment account are hidden.
  - amount (greater than zero)
  - note (optional short text)
- A transfer into the credit card pays the debt down. It is not an expense, so left over does not change.
- A pending expense is marked unsettled on its row.
- Each row can be deleted.
- Adding or deleting a row updates the totals on the other screens immediately.

### Budgets

- One row per expense category for the selected month.
- Fields: category, budget amount, spent (calculated), remaining (budget − spent).
- The user can edit the budget amount.
- Income categories do not have budgets.

### Month summary

- Daily running balance for the selected month.
- The opening net is calculated, not typed as one number: cash + bank − credit-card debt. Each of those three opening amounts can be edited for the selected month. Cash and card debt cannot be set below zero. The bank can be negative, which is an overdraft.
- Walk the days in order. Each day adds that day’s income and subtracts that day’s expenses. A transfer is shown in its own column and leaves the running balance unchanged.
- Show the closing balance on the last day. It equals opening net + income − expenses.
- Show the top three expense categories by amount.

Changing the month updates every screen. March data and April data stay separate.

## 5. Data kept in memory

Store plain JavaScript objects and arrays. Do not use `localStorage`.

### Categories

Fixed lists.

| Kind | Name |
|---|---|
| Income | Salary, Freelance, Other income |
| Expense | Rent, Groceries, Transport, Utilities, Phone, Eating out, Health, Study, Entertainment, Other expense |

Each expense category has a stable id used by transactions and budgets.

### Month

- `id` such as `2026-03`
- `label` such as `March 2026`
- `openingBalance` number, kept equal to that month’s opening net (cash + bank − credit-card debt)

### Accounts

Fixed list. `cash` and `debit` (the bank) are assets. `credit` is a liability: the stored number is the amount owed.

Each month has its own opening amounts:

| Month | Cash | Bank | Card debt | Opening net |
|---|---:|---:|---:|---:|
| March 2026 | 400 | 2,050 | 450 | 2,000 |
| April 2026 | 200 | 3,500 | 300 | 3,400 |

### Savings goal

One goal for the whole ledger: name صندوق الطوارئ, target `10,000`, measured against the bank account.

### Recurring bill

The same four bills apply to every month.

| Id | Name | Category | Amount | Due day | Account |
|---|---|---|---:|---:|---|
| `rent` | Apartment rent | Rent | 2,500 | 1 | Bank |
| `stream` | Streaming subscription | Entertainment | 39.90 | 5 | Credit card |
| `utilities` | Electricity | Utilities | 220 | 10 | Bank |
| `phone` | Mobile plan | Phone | 80 | 18 | Bank |

A bill is paid in a month when that month has an expense whose `billId` matches. Recording a payment creates that expense, dated on the due day (or the last day of the month if the due day does not exist). Deleting the expense makes the bill unpaid again.

### Budget

- `monthId`
- `categoryId`
- `amount` (the limit for that category in that month)

### Transaction

- `id`
- `monthId`
- `date` (`YYYY-MM-DD`)
- `type` (`income`, `expense`, or `transfer`)
- `amount` (positive number)
- `note`
- for income and expense: `categoryId`, `method` (`cash`, `debit`, or `credit`), optional `billId`, optional `status` (`cleared` or `pending`; missing means cleared)
- for a transfer: `fromAccount` and `toAccount` instead of a category and a payment account

## 6. Calculation rules

- **Income total** = sum of income amounts in the selected month.
- **Expense total** = sum of expense amounts in the selected month.
- **Left over** = income total − expense total.
- **Spent for a category** = sum of expense amounts in that category for the month.
- **Remaining budget** = budget − spent. Negative remaining means over budget.
- **Percent used** = spent ÷ budget, rounded to the nearest percent. A budget of zero is shown as 100% once anything has been spent.
- **Running balance** starts at the month’s opening net. For each day, add that day’s income and subtract that day’s expenses. Transfers do not change it. Days with no activity keep the previous balance and are shown quietly. The last value is the closing balance.
- **Account movement.** An income or expense changes only its payment account. Cash and the bank increase with income and decrease with an expense. The card balance is the debt: an expense increases it and an income (a refund) decreases it. A transfer decreases the source account and increases the destination. When the credit card is the source, its debt increases; when it is the destination, its debt decreases.
- **Current account balance** includes pending transactions. **Settled balance** leaves them out. The published totals, category spending, card debt, and running balance use the current figures, because the money is already committed.
- **Net worth** = cash + bank − card debt. It equals opening net + income − expenses. A transfer does not change it.
- Amounts display with two decimal places and a currency label. Use `ILS` (شيكل). Store numbers only; format them when rendering.
- A transaction date must belong to its `monthId`. The add form defaults the date to a day inside the selected month.

## 7. Sample data

Load this when the script starts so the first screen is not empty.

**March 2026** — opening balance `2,000`

| Date | Type | Category | Amount | Method | Note |
|---|---|---|---|---|---|
| 2026-03-01 | Income | Salary | 8,000 | Debit card | March salary |
| 2026-03-01 | Expense | Rent | 2,500 | Debit card | Apartment rent |
| 2026-03-03 | Expense | Groceries | 180 | Cash | Supermarket |
| 2026-03-05 | Expense | Transport | 60 | Cash | Metro and taxi |
| 2026-03-06 | Transfer | Bank → cash | 100 | — | ATM withdrawal |
| 2026-03-08 | Expense | Eating out | 95 | Credit card | Dinner |
| 2026-03-10 | Expense | Utilities | 220 | Debit card | Electricity |
| 2026-03-12 | Expense | Groceries | 140 | Debit card | Weekly shop |
| 2026-03-15 | Income | Freelance | 600 | Debit card | Small project |
| 2026-03-16 | Transfer | Bank → credit card | 200 | — | Partial card payment |
| 2026-03-18 | Expense | Phone | 80 | Debit card | Mobile plan |
| 2026-03-20 | Expense | Study | 150 | Credit card | Course book |
| 2026-03-22 | Expense | Transport | 45 | Cash | Taxi |
| 2026-03-25 | Expense | Entertainment | 70 | Credit card | Cinema, still pending |
| 2026-03-28 | Expense | Health | 90 | Debit card | Pharmacy |

March budgets:

| Category | Budget |
|---|---|
| Rent | 2,500 |
| Groceries | 400 |
| Transport | 150 |
| Utilities | 250 |
| Phone | 80 |
| Eating out | 200 |
| Health | 100 |
| Study | 100 |
| Entertainment | 150 |
| Other expense | 100 |

Rent, electricity, and the phone plan in March are linked to their recurring bills. The streaming subscription is unpaid. The cinema charge is pending.

March account balances after these rows:

| Account | Balance |
|---|---:|
| Cash | 215 |
| Bank | 7,320 |
| Card debt | 565 |
| Net worth | 6,970 |
| Settled net worth | 7,040 |

The settled net is higher by the pending 70. Study is over budget (150 spent, 100 budget, 150% used). Groceries is under budget (320 spent, 400 budget, 80% used). The emergency fund is 73% full because 7,320 of 10,000 is in the bank. On 6 March and 16 March the running balance stays flat while the transfer column shows 100 and 200.

**April 2026** — opening net `3,400`, from cash `200`, bank `3,500`, and card debt `300`. Include salary and rent only, and link the rent to the rent bill. Electricity, the phone plan, and the streaming subscription stay unpaid, so recording one during the demo is obvious. April then ends at cash `200`, bank `9,000`, card debt `300`, and net worth `8,900`.

## 8. Implementation phases

Finish each phase before starting the next. A phase is done only when its check passes in the browser.

### Phase 1 — Page shell

Build the empty website frame.

- Create `index.html`, `styles.css`, and `app.js`.
- Add a header with the name SpendMonth and a month selector containing March 2026 and April 2026.
- Add navigation for This month, Transactions, Budgets, and Month summary.
- Show one empty content area that changes when a nav item is clicked.
- Style a simple, readable layout: white background, clear totals, enough spacing for a class demo on a laptop screen.

**Done when:** all four views can be opened, the month can be switched, and no transaction logic exists yet.

### Phase 2 — In-memory data

Put the model and the sample data in `app.js`.

- Define categories, months, budgets, and transactions as in sections 5 and 7.
- Write small functions that return data for one `monthId`: transactions, budgets, income total, expense total, and left over.
- Do not render the numbers yet. Call the functions once from the console or a temporary debug line and confirm the March totals.

Expected March totals from the sample table:

- Income: `8,600`
- Expenses: `3,630`
- Left over: `4,970`

**Done when:** those three numbers are produced from the arrays, and April returns only its own salary and rent.

### Phase 3 — This month dashboard

Render Phase 2 results on the This month view.

- Show income, expenses, and left over for the selected month.
- List every expense category with budget, spent, and remaining.
- Highlight categories where spent is above budget.
- Switching the month replaces the numbers. April must not show March grocery lines.

**Done when:** March shows left over `4,970`, Study is marked over budget, and April shows a different left-over figure.

### Phase 4 — Transaction list, add, and delete

Make the ledger editable in memory.

- Render the selected month’s transactions, newest date first.
- Add filters for type and category.
- Add the form from section 4. Validate date, type, category, and amount before creating the object.
- Push the new object into the in-memory array and re-render.
- Delete removes that object from the array and re-renders.
- Dashboard totals change as soon as a line is added or removed.

**Done when:** adding `45` Eating out in March increases expenses from `3,630` to `3,675` and increases Eating out spent by `45`. Deleting that line restores the old total. April’s list does not gain that line.

### Phase 5 — Budgets

Let the user change limits for the selected month.

- Render budget rows for the selected month.
- Editing a budget updates that month’s budget object only.
- Remaining and the over-budget marker recalculate.
- Spent stays a calculated value and cannot be typed.

**Done when:** raising March Study budget from `100` to `200` clears the over-budget marker, and April budgets stay unchanged.

### Phase 6 — Month summary

Show how the balance moves through the month.

- On the Month summary view, show the opening net and allow the three opening account amounts to be edited for the selected month.
- Build a day-by-day running balance using the rules in section 6.
- Show the closing balance.
- Show the top three expense categories by spent amount.

March check, using the sample opening balance of `2,000` and no extra transactions:

- Closing balance = opening balance + income − expenses = `2,000 + 8,600 − 3,630` = `6,970`.
- Top expenses include Rent (`2,500`), then Groceries (`320`), then Utilities (`220`).

**Done when:** the closing balance matches that formula, raising cash or bank by `100` raises the opening net and the closing balance by `100`, raising the card debt by `100` lowers both by `100`, and the top three list matches the sample. A transfer day shows its amount and the same balance as the day before.

### Phase 7 — Demo polish

Prepare the app for the class walkthrough.

- Empty states: April’s extra categories show zero spent; a filter with no rows says that the month has no matching transactions.
- Form resets after a successful add and shows a short error when validation fails.
- Totals always show two decimal places and the `شيكل` label.
- Keyboard and click both reach every button and field.
- Re-check the demo script below on a fresh refresh.

**Done when:** a classmate can follow section 9 without broken totals, a blank screen, or data leaking across months.

### Phase 8 — Real-life ledger

Show where the money is, without changing the March income, expense, and left-over totals.

- Give each month opening amounts for cash, bank, and card debt that add up to the opening net in section 5.
- Apply every income, expense, and transfer to those accounts with the rules in section 6.
- Show the four balances, the emergency fund, recurring bills, budget percent, and the latest transactions on This month.
- Accept transfers in the transaction form, and ignore them in income, expenses, left over, and the running balance.
- Mark the cinema charge pending. Keep it in the current totals, and show the settled net beside them.
- Let **Record payment** create the bill’s expense. Deleting that expense makes the bill unpaid again.

**Done when:** a fresh March shows cash `215`, bank `7,320`, card debt `565`, and net `6,970`. Moving `50` from the bank to cash changes those two accounts only. Recording the `39.90` subscription raises expenses and card debt by `39.90` and leaves the bank unchanged. The same subscription is still unpaid in April.

## 9. Class demo script

Refresh the page first so the sample data is clean.

1. Open **This month** on March 2026. Read income `8,600`, expenses `3,630`, and left over `4,970`.
2. Point at **Study** as over budget and **Groceries** as under budget. Show cash `215`, bank `7,320`, card debt `565`, net `6,970`, and the emergency fund at `73%`. The streaming subscription is the unpaid bill.
3. Open **Transactions**, add an Eating out expense of `45` dated in March, and show the new expense total `3,675`.
4. Open **Budgets** and show Eating out spent increased by `45`.
5. Switch to April 2026 and show that the new expense is not in April. Rent is paid there; electricity, the phone plan, and the subscription are not.
6. Open **Month summary** on March and show the running balance ending at `6,970` before the extra `45`, or `6,925` after it. The 6 March withdrawal and the 16 March card payment appear as transfers and do not move the balance.
7. Refresh, then record the streaming subscription on March. Expenses become `3,669.90` and card debt becomes `604.90`. The bank stays `7,320`. April still shows that subscription as unpaid.

## 10. File checklist

| File | Responsibility |
|---|---|
| `PROJECT.md` | This brief and phase plan |
| `index.html` | Header, month selector, navigation, four view containers, transaction form |
| `styles.css` | Layout, totals, tables, over-budget state |
| `app.js` | Sample data, accounts, bills, calculations, rendering, add, delete, budget edit, bill payment |

## 11. Phase order

```
Phase 1  Page shell
Phase 2  In-memory data and totals
Phase 3  This month dashboard
Phase 4  Transactions (list, filter, add, delete)
Phase 5  Budgets
Phase 6  Month summary and running balance
Phase 7  Demo polish
Phase 8  Accounts, transfers, bills, and pending charges
```

Do not start Phase 4 until March and April totals are correct. Phases 5–7 display or edit those same totals. Phase 8 adds accounts and transfers around them; it must leave March income, expenses, and left over unchanged.
