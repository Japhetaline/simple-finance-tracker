🔖 Project Title & Description

**Project Title**
Simple Finance Tracker (React)

**Short Description — What & Who**
A lightweight, easy-to-use personal finance tracker built with React for users who want to track income, expenses, and simple budgets without complexity. Target audience: freelancers, small- business owners, and individuals who prefer a privacy-friendly, local-first tool (no complex sign-ups).

**Why it matters**
Many finance apps are bloated, privacy-invasive, or costly. This project provides a minimal, fast, and transparent tracker that helps users understand cash flow, spot trends, and export data — all with a clean UI and minimal setup.

---

## 🛠️ Tech Stack

**Frontend**

* React (Create React App / Vite)
* React Router (if multi-page)
* React Context or Zustand for state
* CSS (Tailwind CSS or plain CSS modules)
* Charting: Chart.js or Recharts (simple charts)
* Form handling: React Hook Form (optional)

**Testing**

* Jest
* React Testing Library

**Build / Tooling**

* Vite 
* ESLint + Prettier
* TypeScript (optional — recommended for better DX)
* Git + GitHub

**CI / CD**

* GitHub Actions for lint/test/build

**Storage / Backend**

* localStorage for initial MVP
* Optional: REST API (Express / Supabase / Firebase) for multi-device sync (future)

**Dev tools**

* Node.js (LTS)
* pnpm / npm / yarn
* VS Code (with AI coding plugin optional)

---

## 🎯 Minimal MVP Feature List

1. Add income / expense entries (amount, date, category, notes)
2. Edit & delete entries
3. Monthly summary: total income, total expense, net
4. Category breakdown (pie chart)
5. Simple line chart of balance over time
6. Export/Import CSV
7. Persistent storage via `localStorage`
8. Responsive UI (mobile + desktop)

---

## 🧭 Proposed File Structure (MVP)

```
simple-finance-tracker-react/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ Header.jsx
│  │  ├─ TransactionForm.jsx
│  │  ├─ TransactionList.jsx
│  │  ├─ SummaryCard.jsx
│  │  ├─ Charts/
│  │  │  ├─ BalanceChart.jsx
│  │  │  └─ CategoryPie.jsx
│  ├─ context/
│  │  └─ FinanceContext.jsx
│  ├─ hooks/
│  │  └─ useLocalStorage.js
│  ├─ utils/
│  │  ├─ csv.js
│  │  └─ date.js
│  ├─ pages/
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ .github/
│  └─ workflows/
│     └─ ci.yml
├─ package.json
└─ README.md
```

---

## 🚀 Quick Start — Commands

Using Vite + npm (TypeScript optional):

```bash
# create project
npm create vite@latest simple-finance-tracker-react -- --template react

cd simple-finance-tracker-react
npm install

# add testing & libs
npm install chart.js react-chartjs-2 react-hook-form
npm install --save-dev jest @testing-library/react @testing-library/jest-dom eslint prettier

# run dev
npm run dev
```

(If you prefer TypeScript, choose `--template react-ts` when creating.)

---

## 🧠 AI Integration Strategy

Below are concrete ways to integrate AI into your workflow for this project.

### 1. Code generation (scaffolding & features)

**What to use**: Cursor
**How**:

* Use AI to scaffold components from prompts, e.g.:

  * Prompt: *"Create a React functional component `TransactionForm` using React Hook Form that accepts fields: amount, date, category, notes, and a submit callback. Include basic validation (required, amount > 0). Use tailwind classes."*
* Generate utilities like `csv.js` for export/import:

  * Prompt: *"Write an `exportToCSV(transactions)` function that converts an array of transaction objects to downloadable CSV in the browser."*
* Generate test skeletons:

  * Prompt: *"Generate React Testing Library tests for `TransactionList` which verifies rendering of transactions and delete-button behavior."*

**Practical tip**: Feed the AI the component filename, the props interface, and the desired behavior. Ask for minimal but production-ready code.

### 2. Testing (unit & integration)

**Tools**: Jest, React Testing Library
**AI prompts & workflow**:

* For each component, ask the AI to produce unit tests:

  * Prompt: *"Write Jest + React Testing Library tests for `SummaryCard` which calculates total income/expenses given sample data."*
* Use AI-generated test cases as a first-pass; run them and iterate.

**Automation**:

* Create a test generation guide: for each new component, run a short prompt to auto-generate tests and then manually adjust.

### 3. Documentation

**What to generate**:

* Component docstrings/JS Doc comments
* README usage examples and API docs for utilities
* CHANGELOG entries

**AI usage**:

* Use prompts like: *"Generate a README section explaining how to use `useLocalStorage` hook with examples."*
* For docstrings: instruct AI to add concise one-sentence summaries and param descriptions.

### 4. Context-aware techniques (feeding file tree, specs, diffs)

**Feeding context**:

* Provide the AI the project file tree and the content of a single file when asking for modifications. Example prompt: *"Given the file `FinanceContext.jsx` (paste file), refactor to use reducer pattern and include actions: ADD\_TRANSACTION, EDIT\_TRANSACTION, DELETE\_TRANSACTION."*
* For PR/diff generation: give the AI a diff or the before/after files to craft commit messages and PR descriptions.
* When the AI proposes code, include a short project README or component contract so outputs align with architecture choices.

**Security / privacy**:

* Avoid sending sensitive keys or user data. When using third-party hosted AI, treat shared code as public.

---

## 🧪 Testing Strategy & Example Tests

**Unit tests to create**

* `TransactionForm` validation (amount positive, required fields)
* `useLocalStorage` read/write behavior (mock localStorage)
* `TransactionList` renders/filtering and delete callback

**Example test (React Testing Library / Jest)**

```js
// src/components/__tests__/TransactionForm.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import TransactionForm from '../TransactionForm';

test('validates amount and required fields', async () => {
  const onSubmit = jest.fn();
  render(<TransactionForm onSubmit={onSubmit} />);

  fireEvent.click(screen.getByText(/add transaction/i));

  expect(await screen.findByText(/amount is required/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/amount/i), { target: { value: '-5' } });
  fireEvent.click(screen.getByText(/add transaction/i));

  expect(await screen.findByText(/amount must be greater than 0/i)).toBeInTheDocument();
});
```

---

## 🧾 Documentation / README Content (Ready-to-use)

You can paste the following into your repo `README.md` as the project plan (edited to taste):

````markdown
# Simple Finance Tracker (React)

## Project Overview
A minimal personal finance tracker for logging income and expenses, producing monthly summaries, category breakdowns, and CSV export. Built with React for a fast, local-first experience.

## Tech Stack
- React (Vite)
- React Hook Form
- Chart.js / react-chartjs-2
- Jest + React Testing Library
- Tailwind CSS or plain CSS modules
- LocalStorage for persistence

## Features (MVP)
- Add/edit/delete transactions
- Monthly summary & net income
- Category pie chart & balance-over-time line chart
- CSV export/import
- Responsive design

## Development
### Setup
```bash
npm create vite@latest simple-finance-tracker-react -- --template react
cd simple-finance-tracker-react
npm install
npm run dev
````

### Testing

```bash
npm test
```

## AI Integration Strategy

* Use Copilot/LLM to scaffold components, utilities, and tests.
* Generate tests and docs from prompts.
* Feed AI the file tree or specific file contents when asking for changes to ensure context-aware outputs.

## Project Structure

(see full structure in project plan)

## Contribution

* Follow the code style (ESLint + Prettier)
* Add tests with each new component

````

---

## ✅ Steps to Create Public GitHub Repository & Push README

1. **Create repo on GitHub (web)**
   - Go to GitHub → New repository → name: `simple-finance-tracker-react` → Public → Add README (you can replace later) → Create repository.

2. **Or create locally & push**
```bash
# in project folder
git init
git add .
git commit -m "Initial commit — project scaffold and README"
# replace URL with your GitHub repo remote
git remote add origin git@github.com:<your-username>/simple-finance-tracker-react.git
git branch -M main
git push -u origin main
````

3. **Add README content**

   * Replace the README with the prepared markdown content and commit.

---

## ✅ Example GitHub Actions CI (basic)

Create `.github/workflows/ci.yml`:

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Use Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build --if-present
      - run: npm test --if-present
```

---

## 🔧 Implementation Hints & Component Responsibilities

* **FinanceContext**: holds transactions, categories, and provides actions to mutate state.
* **useLocalStorage**: generic hook for syncing state to localStorage.
* **TransactionForm**: controlled form to add/edit; validates via React Hook Form.
* **TransactionList**: shows items with filters (date range, category) and delete/edit actions.
* **SummaryCard**: calculates totals given transactions data.
* **Charts**: keep chart data creation in utility functions (for testability).

---

## 💬 Example AI Prompts (copy-paste ready)

**Scaffold a component**

```
"Create a React functional component named TransactionList that accepts `transactions` (array) and `onDelete(id)` props. Render each item in a table with columns: Date, Description, Category, Amount, Actions. Use semantic HTML and minimal Tailwind classes for layout."
```

**Write tests**

```
"Write Jest + React Testing Library tests that render TransactionList with three transactions and assert that all three amounts are displayed, and clicking delete calls onDelete with the correct id."
```

**Refactor / context-aware request**

```
"I will paste the file `FinanceContext.jsx`. Refactor it to use a reducer with actions ADD_TRANSACTION, EDIT_TRANSACTION, DELETE_TRANSACTION, and export addTransaction/editTransaction/deleteTransaction helpers. Keep localStorage syncing logic intact."
(paste the file content)
```

---

## 📈 Next Steps (beyond MVP)

* Add authentication and server sync (Supabase / Firebase).
* Add budgets & recurring transactions.
* Add CSV import mapping UI.
* Add export to Excel and PDF receipts.

---

## Final Notes

* Keep the app small and test-driven: add tests for each component as you build.
* Use AI to bootstrap code and tests, but always review and run tests locally.
* Start with `localStorage` for simplicity; add backend later if you need sync across devices.

---