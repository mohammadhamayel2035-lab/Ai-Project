const categories = [
  { id: "salary", name: "الراتب", kind: "income" },
  { id: "freelance", name: "عمل حر", kind: "income" },
  { id: "other-income", name: "دخل آخر", kind: "income" },
  { id: "rent", name: "الإيجار", kind: "expense" },
  { id: "groceries", name: "البقالة", kind: "expense" },
  { id: "transport", name: "المواصلات", kind: "expense" },
  { id: "utilities", name: "الفواتير", kind: "expense" },
  { id: "phone", name: "الهاتف", kind: "expense" },
  { id: "eating-out", name: "المطاعم", kind: "expense" },
  { id: "health", name: "الصحة", kind: "expense" },
  { id: "study", name: "الدراسة", kind: "expense" },
  { id: "entertainment", name: "الترفيه", kind: "expense" },
  { id: "other-expense", name: "مصروف آخر", kind: "expense" },
];

const months = [
  { id: "2026-03", label: "مارس 2026", openingBalance: 2000 },
  { id: "2026-04", label: "أبريل 2026", openingBalance: 3400 },
];

const accounts = [
  { id: "cash", name: "النقد", kind: "asset" },
  { id: "debit", name: "حساب البنك", kind: "asset" },
  { id: "credit", name: "بطاقة الائتمان", kind: "liability" },
];

const accountOpenings = {
  "2026-03": { cash: 400, debit: 2050, credit: 450 },
  "2026-04": { cash: 200, debit: 3500, credit: 300 },
};

const savingsGoal = {
  name: "صندوق الطوارئ",
  target: 10000,
  accountId: "debit",
};

const bills = [
  { id: "rent", name: "إيجار الشقة", categoryId: "rent", amount: 2500, dueDay: 1, method: "debit" },
  { id: "stream", name: "اشتراك المشاهدة", categoryId: "entertainment", amount: 39.9, dueDay: 5, method: "credit" },
  { id: "utilities", name: "فاتورة الكهرباء", categoryId: "utilities", amount: 220, dueDay: 10, method: "debit" },
  { id: "phone", name: "فاتورة الجوال", categoryId: "phone", amount: 80, dueDay: 18, method: "debit" },
];

const expenseBudgetAmounts = {
  rent: 2500,
  groceries: 400,
  transport: 150,
  utilities: 250,
  phone: 80,
  "eating-out": 200,
  health: 100,
  study: 100,
  entertainment: 150,
  "other-expense": 100,
};

const budgets = months.flatMap((month) =>
  Object.entries(expenseBudgetAmounts).map(([categoryId, amount]) => ({
    monthId: month.id,
    categoryId,
    amount,
  }))
);

const transactions = [
  { id: "tx-1", monthId: "2026-03", date: "2026-03-01", type: "income", categoryId: "salary", amount: 8000, method: "debit", note: "راتب مارس" },
  { id: "tx-2", monthId: "2026-03", date: "2026-03-01", type: "expense", categoryId: "rent", amount: 2500, method: "debit", note: "إيجار الشقة", billId: "rent" },
  { id: "tx-3", monthId: "2026-03", date: "2026-03-03", type: "expense", categoryId: "groceries", amount: 180, method: "cash", note: "السوبرماركت" },
  { id: "tx-4", monthId: "2026-03", date: "2026-03-05", type: "expense", categoryId: "transport", amount: 60, method: "cash", note: "مترو وسيارة أجرة" },
  { id: "tx-16", monthId: "2026-03", date: "2026-03-06", type: "transfer", fromAccount: "debit", toAccount: "cash", amount: 100, note: "سحب من الصراف" },
  { id: "tx-5", monthId: "2026-03", date: "2026-03-08", type: "expense", categoryId: "eating-out", amount: 95, method: "credit", note: "عشاء" },
  { id: "tx-6", monthId: "2026-03", date: "2026-03-10", type: "expense", categoryId: "utilities", amount: 220, method: "debit", note: "الكهرباء", billId: "utilities" },
  { id: "tx-7", monthId: "2026-03", date: "2026-03-12", type: "expense", categoryId: "groceries", amount: 140, method: "debit", note: "تسوق أسبوعي" },
  { id: "tx-8", monthId: "2026-03", date: "2026-03-15", type: "income", categoryId: "freelance", amount: 600, method: "debit", note: "مشروع صغير" },
  { id: "tx-17", monthId: "2026-03", date: "2026-03-16", type: "transfer", fromAccount: "debit", toAccount: "credit", amount: 200, note: "تسديد جزء من البطاقة" },
  { id: "tx-9", monthId: "2026-03", date: "2026-03-18", type: "expense", categoryId: "phone", amount: 80, method: "debit", note: "اشتراك الجوال", billId: "phone" },
  { id: "tx-10", monthId: "2026-03", date: "2026-03-20", type: "expense", categoryId: "study", amount: 150, method: "credit", note: "كتاب دراسي" },
  { id: "tx-11", monthId: "2026-03", date: "2026-03-22", type: "expense", categoryId: "transport", amount: 45, method: "cash", note: "سيارة أجرة" },
  { id: "tx-12", monthId: "2026-03", date: "2026-03-25", type: "expense", categoryId: "entertainment", amount: 70, method: "credit", note: "السينما", status: "pending" },
  { id: "tx-13", monthId: "2026-03", date: "2026-03-28", type: "expense", categoryId: "health", amount: 90, method: "debit", note: "الصيدلية" },
  { id: "tx-14", monthId: "2026-04", date: "2026-04-01", type: "income", categoryId: "salary", amount: 8000, method: "debit", note: "راتب أبريل" },
  { id: "tx-15", monthId: "2026-04", date: "2026-04-01", type: "expense", categoryId: "rent", amount: 2500, method: "debit", note: "إيجار الشقة", billId: "rent" },
];

function transactionsFor(monthId) {
  return transactions.filter((item) => item.monthId === monthId);
}

function budgetsFor(monthId) {
  return budgets.filter((item) => item.monthId === monthId);
}

function incomeTotal(monthId) {
  return transactionsFor(monthId)
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);
}

function expenseTotal(monthId) {
  return transactionsFor(monthId)
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);
}

function leftOver(monthId) {
  return incomeTotal(monthId) - expenseTotal(monthId);
}

function categoryById(categoryId) {
  return categories.find((item) => item.id === categoryId);
}

function spentFor(monthId, categoryId) {
  return transactionsFor(monthId)
    .filter((item) => item.type === "expense" && item.categoryId === categoryId)
    .reduce((total, item) => total + item.amount, 0);
}

function netOpening(monthId) {
  const opening = accountOpenings[monthId];
  return opening.cash + opening.debit - opening.credit;
}

function accountDelta(item, accountId) {
  if (item.type === "transfer") {
    if (item.fromAccount === accountId) {
      return accountId === "credit" ? item.amount : -item.amount;
    }
    if (item.toAccount === accountId) {
      return accountId === "credit" ? -item.amount : item.amount;
    }
    return 0;
  }
  if (item.method !== accountId) {
    return 0;
  }
  if (accountId === "credit") {
    return item.type === "expense" ? item.amount : -item.amount;
  }
  return item.type === "income" ? item.amount : -item.amount;
}

function accountBalance(monthId, accountId, settledOnly = false) {
  return transactionsFor(monthId).reduce((total, item) => {
    if (settledOnly && item.status === "pending") {
      return total;
    }
    return total + accountDelta(item, accountId);
  }, accountOpenings[monthId][accountId]);
}

function netWorth(monthId, settledOnly = false) {
  return accountBalance(monthId, "cash", settledOnly)
    + accountBalance(monthId, "debit", settledOnly)
    - accountBalance(monthId, "credit", settledOnly);
}

function pendingTransactions(monthId) {
  return transactionsFor(monthId).filter((item) => item.status === "pending");
}

function billPayment(monthId, billId) {
  return transactionsFor(monthId).find((item) => item.type === "expense" && item.billId === billId);
}

function usagePercent(spent, budget) {
  if (budget <= 0) {
    return spent > 0 ? 100 : 0;
  }
  return Math.round((spent / budget) * 100);
}

function formatAmount(amount) {
  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const sign = amount < 0 ? "-" : "";
  return `<bdi dir="ltr">${sign}${formatted}</bdi> شيكل`;
}

const views = {
  month: {
    title: "هذا الشهر",
    message: "سيظهر هنا الدخل والمصروفات وميزانية كل فئة للشهر المحدد.",
  },
  transactions: {
    title: "المعاملات",
    message: "ستظهر هنا حركات الدخل والمصروف للشهر المحدد.",
  },
  budgets: {
    title: "الميزانيات",
    message: "ستظهر هنا حدود الإنفاق لكل فئة في الشهر المحدد.",
  },
  summary: {
    title: "ملخص الشهر",
    message: "سيظهر هنا الرصيد المتتابع يوماً بيوم للشهر المحدد.",
  },
};

const methods = [
  { id: "cash", name: "نقد" },
  { id: "debit", name: "بطاقة خصم" },
  { id: "credit", name: "بطاقة ائتمان" },
];

const state = {
  monthId: months[0].id,
  view: "month",
  filter: "all",
  formError: "",
  draft: null,
  budgetError: "",
  summaryError: "",
};

const monthSelect = document.querySelector("#month-select");
const content = document.querySelector("#content");
const tabs = document.querySelectorAll(".view-tab");

months.forEach((month) => {
  const option = document.createElement("option");
  option.value = month.id;
  option.textContent = month.label;
  monthSelect.appendChild(option);
});

tabs.forEach((tab) => {
  tab.textContent = views[tab.dataset.view].title;
});

function monthLabel(monthId) {
  const month = months.find((item) => item.id === monthId);
  return month ? month.label : "";
}

function renderPlaceholder() {
  const view = views[state.view];
  return `
    <section class="panel">
      <h2>${view.title}</h2>
      <p>${view.message}</p>
      <p class="month-line">الشهر المعروض: ${monthLabel(state.monthId)}</p>
    </section>
  `;
}

function accountCards(monthId) {
  const pending = pendingTransactions(monthId);
  const settledNet = netWorth(monthId, true);
  const currentNet = netWorth(monthId);
  const bank = accountBalance(monthId, savingsGoal.accountId);
  const goalPercent = savingsGoal.target > 0 ? Math.round((bank / savingsGoal.target) * 100) : 0;
  const goalWidth = Math.max(0, Math.min(100, goalPercent));
  const cards = [
    { id: "cash", label: "النقد في اليد", value: accountBalance(monthId, "cash"), hint: "للمشتريات الصغيرة" },
    { id: "debit", label: "حساب البنك", value: accountBalance(monthId, "debit"), hint: "الراتب والإيجار يمران من هنا" },
    { id: "credit", label: "دين البطاقة", value: accountBalance(monthId, "credit"), hint: "يزيد عند الشراء ويقل عند التسديد", debt: true },
  ];
  const cardHtml = cards.map((card) => `
    <article class="account-card${card.debt ? " account-debt" : ""}">
      <p class="account-name">${card.label}</p>
      <p class="account-value amount${card.value < 0 ? " is-negative" : ""}">${formatAmount(card.value)}</p>
      <p class="account-hint">${card.hint}</p>
    </article>
  `).join("");
  const pendingNote = pending.length
    ? `<p class="budget-note">هناك ${pending.length === 1 ? "حركة لم تُسوَّ بعد" : `${pending.length} حركات لم تُسوَّ بعد`}، وهي محسوبة في المصروف وفي الدين لأن الالتزام وقع. بعد التسوية يصبح الصافي ${formatAmount(settledNet)}.</p>`
    : "";

  return `
    <h3>أين المال الآن</h3>
    <p class="budget-note">الصافي = النقد + البنك − دين البطاقة. بدأ الشهر على ${formatAmount(netOpening(monthId))}.</p>
    <div class="accounts">
      ${cardHtml}
      <article class="account-card account-net">
        <p class="account-name">الصافي</p>
        <p class="account-value amount${currentNet < 0 ? " is-negative" : ""}">${formatAmount(currentNet)}</p>
        <p class="account-hint">${pending.length ? "يشمل حركة لم تُسوَّ" : "كل الحركات سوّيت"}</p>
      </article>
    </div>
    ${pendingNote}
    <div class="goal">
      <div class="goal-head">
        <span>${escapeHtml(savingsGoal.name)}</span>
        <span class="amount">${formatAmount(bank)} من ${formatAmount(savingsGoal.target)}</span>
      </div>
      <div class="meter" aria-hidden="true"><span style="width: ${goalWidth}%"></span></div>
      <p class="account-hint">${goalPercent >= 100 ? "هدف الصندوق اكتمل من رصيد البنك." : `${goalPercent}% من الهدف موجود في البنك.`}</p>
    </div>
  `;
}

function billList(monthId) {
  const items = bills.map((bill) => {
    const payment = billPayment(monthId, bill.id);
    const meta = `يوم ${bill.dueDay} · ${escapeHtml(categoryById(bill.categoryId).name)} · ${formatAmount(bill.amount)}`;
    const stateHtml = payment
      ? `<span class="badge badge-paid">دُفعت <bdi dir="ltr">${payment.date}</bdi></span>`
      : `<button type="button" class="primary-button small-button" data-pay-bill="${bill.id}">تسجيل الدفع</button>`;
    return `
      <li>
        <div>
          <p class="bill-name">${escapeHtml(bill.name)}</p>
          <p class="bill-meta">${meta}</p>
        </div>
        ${stateHtml}
      </li>
    `;
  }).join("");

  return `
    <h3 class="section-gap">فواتير تتكرر كل شهر</h3>
    <p class="budget-note">الفاتورة لا تُحسب مصروفاً إلا بعد تسجيل دفعها. حذف الحركة يعيد الفاتورة إلى «لم تُدفع».</p>
    <ul class="bill-list">${items}</ul>
  `;
}

function recentList(monthId) {
  const rows = transactionsFor(monthId)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 4);
  if (!rows.length) {
    return `<p>لا توجد حركات في هذا الشهر.</p>`;
  }
  return `
    <ul class="bill-list">
      ${rows.map((item) => `
        <li>
          <div>
            <p class="bill-name">${escapeHtml(transactionTitle(item))}</p>
            <p class="bill-meta"><bdi dir="ltr">${item.date}</bdi> · ${escapeHtml(item.note || typeName(item.type))}</p>
          </div>
          <span class="amount">${formatAmount(item.amount)}</span>
        </li>
      `).join("")}
    </ul>
  `;
}

function renderMonth() {
  const monthId = state.monthId;
  const left = leftOver(monthId);
  const rows = budgetsFor(monthId)
    .map((budget) => {
      const spent = spentFor(monthId, budget.categoryId);
      const remaining = budget.amount - spent;
      const over = spent > budget.amount;
      const name = categoryById(budget.categoryId).name;
      const percent = usagePercent(spent, budget.amount);
      const width = Math.max(0, Math.min(100, percent));
      const mark = over ? '<span class="over-mark">تجاوز الميزانية</span>' : "";
      return `
        <tr class="${over ? "is-over" : ""}">
          <td>${name}${mark}</td>
          <td><span class="amount">${formatAmount(budget.amount)}</span></td>
          <td><span class="amount">${formatAmount(spent)}</span></td>
          <td><span class="amount">${formatAmount(remaining)}</span></td>
          <td class="meter-cell">
            <div class="meter" aria-hidden="true"><span style="width: ${width}%"></span></div>
            <span class="meter-label">${percent}%</span>
          </td>
        </tr>
      `;
    })
    .join("");

  return `
    <section class="panel dashboard">
      <h2>هذا الشهر</h2>
      <p class="month-label">${monthLabel(monthId)}</p>
      <p class="budget-note">ليلى تستلم الراتب في البنك، تدفع الإيجار منه، وتترك مشتريات البطاقة ديناً إلى أن تسدده.</p>
      <div class="totals">
        <article class="total">
          <p class="total-label">الدخل</p>
          <p class="total-value amount">${formatAmount(incomeTotal(monthId))}</p>
        </article>
        <article class="total">
          <p class="total-label">المصروفات</p>
          <p class="total-value amount">${formatAmount(expenseTotal(monthId))}</p>
        </article>
        <article class="total total-left">
          <p class="total-label">المتبقي</p>
          <p class="total-value amount${left < 0 ? " is-negative" : ""}">${formatAmount(left)}</p>
        </article>
      </div>
      ${accountCards(monthId)}
      ${billList(monthId)}
      <h3>ميزانية الفئات</h3>
      <div class="table-wrap">
        <table class="category-table">
          <thead>
            <tr>
              <th>الفئة</th>
              <th>الميزانية</th>
              <th>المصروف</th>
              <th>المتبقي</th>
              <th>الاستهلاك</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <h3 class="section-gap">آخر الحركات</h3>
      ${recentList(monthId)}
    </section>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function daysInMonth(monthId) {
  const [year, month] = monthId.split("-").map(Number);
  return new Date(year, month, 0).getDate();
}

function defaultDraft() {
  return {
    date: `${state.monthId}-01`,
    type: "expense",
    categoryId: "groceries",
    amount: "",
    method: "cash",
    fromAccount: "debit",
    toAccount: "cash",
    note: "",
  };
}

function activeDraft() {
  const draft = state.draft ? { ...defaultDraft(), ...state.draft } : defaultDraft();
  if (!String(draft.date).startsWith(state.monthId)) {
    draft.date = `${state.monthId}-01`;
  }
  if (draft.type !== "transfer") {
    const options = categories.filter((item) => item.kind === draft.type);
    if (!options.some((item) => item.id === draft.categoryId)) {
      draft.categoryId = options[0].id;
    }
  }
  if (!accounts.some((item) => item.id === draft.fromAccount)) {
    draft.fromAccount = "debit";
  }
  if (!accounts.some((item) => item.id === draft.toAccount)) {
    draft.toAccount = "cash";
  }
  return draft;
}

function methodName(methodId) {
  const method = methods.find((item) => item.id === methodId);
  return method ? method.name : "";
}

function typeName(type) {
  if (type === "income") {
    return "دخل";
  }
  if (type === "transfer") {
    return "تحويل";
  }
  return "مصروف";
}

function accountName(accountId) {
  const account = accounts.find((item) => item.id === accountId);
  return account ? account.name : "";
}

function transactionTitle(item) {
  if (item.type === "transfer") {
    return `من ${accountName(item.fromAccount)} إلى ${accountName(item.toAccount)}`;
  }
  const category = categoryById(item.categoryId);
  return category ? category.name : "";
}

function visibleTransactions() {
  return transactionsFor(state.monthId)
    .filter((item) => {
      if (state.filter === "all") {
        return true;
      }
      if (state.filter === "income" || state.filter === "expense" || state.filter === "transfer") {
        return item.type === state.filter;
      }
      return item.categoryId === state.filter;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}

function validateTransaction(draft) {
  const date = String(draft.date || "");
  const day = Number(date.slice(8, 10));
  const inMonth = date.startsWith(`${state.monthId}-`) && day >= 1 && day <= daysInMonth(state.monthId);
  if (!inMonth) {
    return "اختر تاريخاً ضمن الشهر المحدد.";
  }
  if (draft.type !== "income" && draft.type !== "expense" && draft.type !== "transfer") {
    return "اختر نوع الحركة.";
  }
  const amount = Number(String(draft.amount).trim().replace(",", "."));
  if (!Number.isFinite(amount) || amount <= 0) {
    return "أدخل مبلغاً أكبر من صفر.";
  }
  if (draft.type === "transfer") {
    if (!accounts.some((item) => item.id === draft.fromAccount) || !accounts.some((item) => item.id === draft.toAccount)) {
      return "اختر الحسابين.";
    }
    if (draft.fromAccount === draft.toAccount) {
      return "اختر حسابين مختلفين.";
    }
    return "";
  }
  const category = categoryById(draft.categoryId);
  if (!category || category.kind !== draft.type) {
    return "اختر فئة تناسب نوع الحركة.";
  }
  if (!methods.some((item) => item.id === draft.method)) {
    return "اختر طريقة الدفع.";
  }
  return "";
}

function syncDraftFromForm() {
  const form = document.querySelector("#tx-form");
  if (!form) {
    return;
  }
  const data = new FormData(form);
  state.draft = {
    date: data.get("date"),
    type: data.get("type"),
    categoryId: data.get("categoryId"),
    amount: data.get("amount"),
    method: data.get("method"),
    fromAccount: data.get("fromAccount"),
    toAccount: data.get("toAccount"),
    note: data.get("note") || "",
  };
}

function addTransaction(draft) {
  const error = validateTransaction(draft);
  state.draft = draft;
  state.formError = error;
  if (error) {
    const errorNode = document.querySelector("#tx-error");
    if (errorNode) {
      errorNode.textContent = error;
    }
    return;
  }

  const amount = Number(String(draft.amount).trim().replace(",", "."));
  const note = String(draft.note || "").trim();
  if (draft.type === "transfer") {
    transactions.push({
      id: `tx-${Date.now()}`,
      monthId: state.monthId,
      date: draft.date,
      type: "transfer",
      fromAccount: draft.fromAccount,
      toAccount: draft.toAccount,
      amount,
      note,
    });
  } else {
    transactions.push({
      id: `tx-${Date.now()}`,
      monthId: state.monthId,
      date: draft.date,
      type: draft.type,
      categoryId: draft.categoryId,
      amount,
      method: draft.method,
      note,
      status: "cleared",
    });
  }
  state.draft = null;
  state.formError = "";
  render();
}

function deleteTransaction(id) {
  syncDraftFromForm();
  const index = transactions.findIndex((item) => item.id === id);
  if (index >= 0) {
    transactions.splice(index, 1);
  }
  render();
}

function renderTransactions() {
  const draft = activeDraft();
  const categoryOptions = categories
    .filter((item) => item.kind === draft.type)
    .map((item) => `<option value="${item.id}"${item.id === draft.categoryId ? " selected" : ""}>${escapeHtml(item.name)}</option>`)
    .join("");
  const methodOptions = methods
    .map((item) => `<option value="${item.id}"${item.id === draft.method ? " selected" : ""}>${escapeHtml(item.name)}</option>`)
    .join("");
  const filterChoices = [
    { value: "all", label: "الكل" },
    { value: "income", label: "الدخل فقط" },
    { value: "expense", label: "المصروف فقط" },
    { value: "transfer", label: "التحويلات فقط" },
  ].concat(categories.map((item) => ({ value: item.id, label: item.name })));
  const filterOptions = filterChoices
    .map((item) => `<option value="${item.value}"${item.value === state.filter ? " selected" : ""}>${escapeHtml(item.label)}</option>`)
    .join("");
  const accountOptions = (selected) => accounts
    .map((item) => `<option value="${item.id}"${item.id === selected ? " selected" : ""}>${escapeHtml(item.name)}</option>`)
    .join("");
  const isTransfer = draft.type === "transfer";
  const rows = visibleTransactions();
  const body = rows.length
    ? rows
        .map((item) => {
          const pending = item.status === "pending" ? '<span class="over-mark">لم تُسوَّ</span>' : "";
          const detail = item.type === "transfer"
            ? escapeHtml(transactionTitle(item))
            : escapeHtml(categoryById(item.categoryId).name);
          const pay = item.type === "transfer" ? "—" : escapeHtml(methodName(item.method));
          return `
          <tr>
            <td><bdi dir="ltr">${item.date}</bdi></td>
            <td><span class="badge badge-${item.type}">${typeName(item.type)}</span>${pending}</td>
            <td>${detail}</td>
            <td>${escapeHtml(item.note)}</td>
            <td>${pay}</td>
            <td><span class="amount">${formatAmount(item.amount)}</span></td>
            <td><button type="button" class="delete-button" data-delete-id="${item.id}">حذف</button></td>
          </tr>
        `;
        })
        .join("")
    : `<tr><td class="empty-cell" colspan="7">لا توجد معاملات مطابقة لهذا الشهر.</td></tr>`;
  const lastDay = String(daysInMonth(state.monthId)).padStart(2, "0");

  return `
    <section class="panel ledger">
      <h2>المعاملات</h2>
      <p class="month-label">${monthLabel(state.monthId)}</p>
      <form id="tx-form" class="tx-form" novalidate>
        <div class="form-grid">
          <label class="field">
            التاريخ
            <input type="date" name="date" required min="${state.monthId}-01" max="${state.monthId}-${lastDay}" value="${escapeHtml(draft.date)}">
          </label>
          <label class="field">
            النوع
            <select name="type">
              <option value="expense"${draft.type === "expense" ? " selected" : ""}>مصروف</option>
              <option value="income"${draft.type === "income" ? " selected" : ""}>دخل</option>
              <option value="transfer"${draft.type === "transfer" ? " selected" : ""}>تحويل بين الحسابات</option>
            </select>
          </label>
          <label class="field"${isTransfer ? " hidden" : ""}>
            الفئة
            <select name="categoryId">${categoryOptions}</select>
          </label>
          <label class="field"${isTransfer ? "" : " hidden"}>
            من حساب
            <select name="fromAccount">${accountOptions(draft.fromAccount)}</select>
          </label>
          <label class="field"${isTransfer ? "" : " hidden"}>
            إلى حساب
            <select name="toAccount">${accountOptions(draft.toAccount)}</select>
          </label>
          <label class="field">
            المبلغ
            <input type="number" name="amount" min="0.01" step="0.01" inputmode="decimal" value="${escapeHtml(draft.amount)}" placeholder="0.00">
          </label>
          <label class="field"${isTransfer ? " hidden" : ""}>
            طريقة الدفع
            <select name="method">${methodOptions}</select>
          </label>
          <label class="field note-field">
            ملاحظة
            <input type="text" name="note" maxlength="80" value="${escapeHtml(draft.note)}" placeholder="اختياري">
          </label>
        </div>
        <p class="budget-note">${isTransfer ? "تسديد البطاقة تحويل من البنك أو النقد إلى البطاقة، وليس مصروفاً. المتبقي لا يتغير." : draft.type === "expense" ? "المصروف على البطاقة يزيد الدين ولا يخرج من البنك إلا عند التسديد." : "الدخل يدخل إلى الحساب الذي تختاره، ولا يغيّر دين البطاقة إلا إذا اخترت البطاقة نفسها."}</p>
        <p id="tx-error" class="form-error" role="alert">${escapeHtml(state.formError)}</p>
        <div class="form-actions">
          <button type="submit" class="primary-button">إضافة حركة</button>
        </div>
      </form>
      <label class="field filter-field">
        عرض
        <select id="tx-filter">${filterOptions}</select>
      </label>
      <div class="table-wrap">
        <table class="category-table">
          <thead>
            <tr>
              <th>التاريخ</th>
              <th>النوع</th>
              <th>الفئة</th>
              <th>ملاحظة</th>
              <th>الدفع</th>
              <th>المبلغ</th>
              <th></th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </div>
    </section>
  `;
}

function updateBudget(monthId, categoryId, rawValue) {
  const amount = Number(String(rawValue).trim().replace(",", "."));
  if (!Number.isFinite(amount) || amount < 0) {
    return false;
  }
  const budget = budgets.find((item) => item.monthId === monthId && item.categoryId === categoryId);
  if (!budget) {
    return false;
  }
  budget.amount = amount;
  return true;
}

function renderBudgets() {
  const monthId = state.monthId;
  const rows = budgetsFor(monthId)
    .map((budget) => {
      const spent = spentFor(monthId, budget.categoryId);
      const remaining = budget.amount - spent;
      const over = spent > budget.amount;
      const name = categoryById(budget.categoryId).name;
      const mark = over ? '<span class="over-mark">تجاوز الميزانية</span>' : "";
      return `
        <tr class="${over ? "is-over" : ""}">
          <td>${name}${mark}</td>
          <td>
            <label class="budget-edit">
              <input
                class="budget-input"
                type="number"
                min="0"
                step="0.01"
                inputmode="decimal"
                aria-label="ميزانية ${escapeHtml(name)}"
                data-budget-category="${budget.categoryId}"
                value="${budget.amount}"
              >
              <span>شيكل</span>
            </label>
          </td>
          <td><span class="amount">${formatAmount(spent)}</span></td>
          <td><span class="amount">${formatAmount(remaining)}</span></td>
        </tr>
      `;
    })
    .join("");

  return `
    <section class="panel ledger">
      <h2>الميزانيات</h2>
      <p class="month-label">${monthLabel(monthId)}</p>
      <p class="budget-note">المصروف يُحسب من المعاملات ولا يمكن تعديله. تغيير الحد يخص هذا الشهر فقط.</p>
      <p id="budget-error" class="form-error" role="alert">${escapeHtml(state.budgetError)}</p>
      <div class="table-wrap">
        <table class="category-table">
          <thead>
            <tr>
              <th>الفئة</th>
              <th>الميزانية</th>
              <th>المصروف</th>
              <th>المتبقي</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
  `;
}

function monthById(monthId) {
  return months.find((item) => item.id === monthId);
}

function runningDays(monthId) {
  const movement = new Map();
  transactionsFor(monthId).forEach((item) => {
    const current = movement.get(item.date) || { income: 0, expense: 0, transfer: 0 };
    if (item.type === "income") {
      current.income += item.amount;
    } else if (item.type === "expense") {
      current.expense += item.amount;
    } else if (item.type === "transfer") {
      current.transfer += item.amount;
    }
    movement.set(item.date, current);
  });

  const days = [];
  let balance = netOpening(monthId);
  const count = daysInMonth(monthId);
  for (let day = 1; day <= count; day += 1) {
    const date = `${monthId}-${String(day).padStart(2, "0")}`;
    const move = movement.get(date) || { income: 0, expense: 0, transfer: 0 };
    balance += move.income - move.expense;
    days.push({
      date,
      income: move.income,
      expense: move.expense,
      transfer: move.transfer,
      balance,
      active: move.income !== 0 || move.expense !== 0 || move.transfer !== 0,
    });
  }
  return days;
}

function topExpenses(monthId) {
  return categories
    .filter((item) => item.kind === "expense")
    .map((item) => ({ name: item.name, spent: spentFor(monthId, item.id) }))
    .filter((item) => item.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 3);
}

function updateAccountOpening(monthId, accountId, rawValue) {
  const text = String(rawValue).trim().replace(",", ".");
  if (!text || text === "-" || text === "." || text === "-.") {
    return false;
  }
  const amount = Number(text);
  if (!Number.isFinite(amount) || (accountId !== "debit" && amount < 0)) {
    return false;
  }
  const opening = accountOpenings[monthId];
  if (!opening || !Object.hasOwn(opening, accountId)) {
    return false;
  }
  opening[accountId] = amount;
  const month = monthById(monthId);
  if (month) {
    month.openingBalance = netOpening(monthId);
  }
  return true;
}

function recordBill(billId) {
  const bill = bills.find((item) => item.id === billId);
  if (!bill || billPayment(state.monthId, bill.id)) {
    return;
  }
  const day = String(Math.min(bill.dueDay, daysInMonth(state.monthId))).padStart(2, "0");
  transactions.push({
    id: `tx-${Date.now()}`,
    monthId: state.monthId,
    date: `${state.monthId}-${day}`,
    type: "expense",
    categoryId: bill.categoryId,
    amount: bill.amount,
    method: bill.method,
    note: bill.name,
    status: "cleared",
    billId: bill.id,
  });
  render();
}

function renderSummary() {
  const monthId = state.monthId;
  const month = monthById(monthId);
  const days = runningDays(monthId);
  const closing = days[days.length - 1].balance;
  const leaders = topExpenses(monthId);
  const leaderList = leaders.length
    ? `<ol class="top-list">${leaders
        .map((item) => `<li><span>${escapeHtml(item.name)}</span> <span class="amount">${formatAmount(item.spent)}</span></li>`)
        .join("")}</ol>`
    : `<p>لا توجد مصروفات في هذا الشهر.</p>`;
  const rows = days
    .map((day) => `
      <tr class="${day.active ? "" : "is-quiet"}">
        <td><bdi dir="ltr">${day.date}</bdi></td>
        <td><span class="amount">${formatAmount(day.income)}</span></td>
        <td><span class="amount">${formatAmount(day.expense)}</span></td>
        <td><span class="amount">${formatAmount(day.transfer)}</span></td>
        <td><span class="amount">${formatAmount(day.balance)}</span></td>
      </tr>
    `)
    .join("");
  const openingFields = accounts.map((account) => {
    const label = account.kind === "liability"
      ? `دين ${account.name} أول الشهر`
      : `${account.name} أول الشهر`;
    return `
      <label class="field">
        ${label}
        <input
          class="budget-input account-input"
          type="number"
          step="0.01"
          inputmode="decimal"
          aria-label="${escapeHtml(label)}"
          data-account="${account.id}"
          value="${accountOpenings[monthId][account.id]}"
        >
      </label>
    `;
  }).join("");

  return `
    <section class="panel ledger">
      <h2>ملخص الشهر</h2>
      <p class="month-label">${monthLabel(monthId)}</p>
      <p class="budget-note">الرصيد اليومي هو الصافي: يبدأ من النقد + البنك − دين البطاقة، ثم يُضاف الدخل ويُخصم المصروف. التحويل يغيّر مكان المال ولا يغيّر الرصيد، لذلك يظهر في عمود التحويل ويبقى الرصيد كما كان.</p>
      <div class="form-grid opening-grid">${openingFields}</div>
      <div class="totals summary-totals">
        <article class="total">
          <p class="total-label">الرصيد الافتتاحي</p>
          <p class="total-value amount">${formatAmount(month.openingBalance)}</p>
        </article>
        <article class="total total-left">
          <p class="total-label">الرصيد الختامي</p>
          <p class="total-value amount${closing < 0 ? " is-negative" : ""}">${formatAmount(closing)}</p>
        </article>
      </div>
      <p id="summary-error" class="form-error" role="alert">${escapeHtml(state.summaryError)}</p>
      <h3>أعلى المصروفات</h3>
      ${leaderList}
      <h3>الرصيد اليومي</h3>
      <div class="table-wrap">
        <table class="category-table">
          <thead>
            <tr>
              <th>اليوم</th>
              <th>الدخل</th>
              <th>المصروف</th>
              <th>تحويل</th>
              <th>الرصيد</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
  `;
}

function render() {
  tabs.forEach((tab) => {
    const active = tab.dataset.view === state.view;
    tab.classList.toggle("is-active", active);
    if (active) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  });

  if (state.view === "month") {
    content.innerHTML = renderMonth();
  } else if (state.view === "transactions") {
    content.innerHTML = renderTransactions();
  } else if (state.view === "budgets") {
    content.innerHTML = renderBudgets();
  } else if (state.view === "summary") {
    content.innerHTML = renderSummary();
  } else {
    content.innerHTML = renderPlaceholder();
  }
}

monthSelect.addEventListener("change", () => {
  syncDraftFromForm();
  state.monthId = monthSelect.value;
  state.formError = "";
  state.budgetError = "";
  state.summaryError = "";
  render();
});

content.addEventListener("submit", (event) => {
  if (event.target.id !== "tx-form") {
    return;
  }
  event.preventDefault();
  const data = new FormData(event.target);
  addTransaction({
    date: data.get("date"),
    type: data.get("type"),
    categoryId: data.get("categoryId"),
    amount: data.get("amount"),
    method: data.get("method"),
    fromAccount: data.get("fromAccount"),
    toAccount: data.get("toAccount"),
    note: data.get("note") || "",
  });
});

content.addEventListener("change", (event) => {
  const target = event.target;
  if (target.id === "tx-filter") {
    syncDraftFromForm();
    state.filter = target.value;
    state.formError = "";
    render();
    return;
  }
  if (target.classList.contains("account-input")) {
    const saved = updateAccountOpening(state.monthId, target.dataset.account, target.value);
    state.summaryError = saved ? "" : "أدخل رقماً. النقد ودين البطاقة لا يقلان عن صفر، والبنك يمكن أن يكون سالباً.";
    render();
    return;
  }
  if (target.classList.contains("budget-input")) {
    const saved = updateBudget(state.monthId, target.dataset.budgetCategory, target.value);
    state.budgetError = saved ? "" : "أدخل حداً صفراً أو أكبر.";
    render();
    return;
  }
  if (target.name === "type" && target.form && target.form.id === "tx-form") {
    const data = new FormData(target.form);
    state.draft = {
      date: data.get("date"),
      type: target.value,
      categoryId: data.get("categoryId"),
      amount: data.get("amount"),
      method: data.get("method"),
      fromAccount: data.get("fromAccount"),
      toAccount: data.get("toAccount"),
      note: data.get("note") || "",
    };
    state.formError = "";
    render();
  }
});

content.addEventListener("click", (event) => {
  const billButton = event.target.closest("[data-pay-bill]");
  if (billButton) {
    recordBill(billButton.dataset.payBill);
    return;
  }
  const button = event.target.closest("[data-delete-id]");
  if (!button) {
    return;
  }
  deleteTransaction(button.dataset.deleteId);
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.dataset.view !== "budgets") {
      state.budgetError = "";
    }
    if (tab.dataset.view !== "summary") {
      state.summaryError = "";
    }
    state.view = tab.dataset.view;
    render();
  });
});

function sameMoney(left, right) {
  return Math.abs(left - right) < 0.001;
}

months.forEach((month) => {
  month.openingBalance = netOpening(month.id);
});

console.assert(sameMoney(incomeTotal("2026-03"), 8600), "March income");
console.assert(sameMoney(expenseTotal("2026-03"), 3630), "March expenses");
console.assert(sameMoney(leftOver("2026-03"), 4970), "March leftover");
console.assert(sameMoney(netWorth("2026-03"), 6970), "March net");
console.assert(sameMoney(accountBalance("2026-03", "cash"), 215), "March cash");
console.assert(sameMoney(accountBalance("2026-03", "debit"), 7320), "March bank");
console.assert(sameMoney(accountBalance("2026-03", "credit"), 565), "March card");
console.assert(sameMoney(incomeTotal("2026-04"), 8000), "April income");
console.assert(sameMoney(expenseTotal("2026-04"), 2500), "April expenses");
console.assert(sameMoney(netWorth("2026-04"), 8900), "April net");

render();
