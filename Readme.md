# Expense Tracker CLI

A simple command-line expense tracker built with Node.js. Track expenses, organize them by category, set monthly budgets with overspend warnings, and export your data to CSV.

This project is based on the [roadmap.sh Expense Tracker](https://roadmap.sh/projects/expense-tracker) project idea.

## Features

- Add, update, and delete expenses
- List all expenses in a table view
- Filter expenses by category
- View spending summaries (overall or by month)
- Set monthly budgets and get warned when you exceed them
- Export all expenses to a CSV file

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine

### Installation

```bash
git clone https://github.com/ShubhangiMishra215/Expense-Tracker.git
cd Expense-Tracker
```

No additional dependencies are required — this project uses only Node's built-in `fs` module.

## Usage

Run commands using:

```bash
node expense-tracker.js <command> [options]
```

### Add an expense

```bash
node expense-tracker.js add --description "Groceries" --amount 45 --category food
```

- `--description` (required) — a short description of the expense
- `--amount` (required) — must be a positive number
- `--category` (optional) — defaults to `uncategorized` if not provided

Output:
```
Expense added successfully (ID: 1)
```

### List expenses

```bash
node expense-tracker.js list
```

Filter by category:

```bash
node expense-tracker.js list --category food
```

### Update an expense

```bash
node expense-tracker.js update --id 1 --description "Rent" --amount 1200 --category housing
```

- `--id` (required) — the ID of the expense to update
- `--description` (required)
- `--amount` (required) — must be a positive number
- `--category` (optional) — leave out to keep the existing category

### Delete an expense

```bash
node expense-tracker.js delete --id 1
```

### View a summary

Total spent across all expenses:

```bash
node expense-tracker.js summary
```

Total spent in a specific month (current year):

```bash
node expense-tracker.js summary --month 7
```

### Set a monthly budget

```bash
node expense-tracker.js budget --month 7 --amount 500
```

Budgets are stored per year and month. Once a budget is set, adding or updating an expense in that month will automatically check your total spending and print a warning if you've gone over:

```
Warning: You have exceeded your budget of $500 for 2026-7. Total spent: $620.
```

### Export expenses to CSV

```bash
node expense-tracker.js export
```

This creates (or overwrites) an `expenses.csv` file in the current directory with columns: `id, date, description, amount, category`.

## Data Storage

The app stores data locally in two JSON files, created automatically in the project directory:

- `expense.json` — all expense records
- `budget.json` — monthly budget limits, keyed by `year-month` (e.g. `2026-7`)

No database setup is required.

## Command Reference

| Command   | Flags                                              | Description                          |
|-----------|-----------------------------------------------------|---------------------------------------|
| `add`     | `--description`, `--amount`, `--category`           | Add a new expense                     |
| `list`    | `--category` (optional)                             | List expenses, optionally filtered    |
| `update`  | `--id`, `--description`, `--amount`, `--category`   | Update an existing expense            |
| `delete`  | `--id`                                              | Delete an expense                     |
| `summary` | `--month` (optional)                                | Show total spending                   |
| `budget`  | `--month`, `--amount`                               | Set a budget for a month              |
| `export`  | —                                                    | Export all expenses to `expenses.csv` |

## Notes & Limitations

- Amounts must be positive numbers; invalid input is rejected with an error message.
- Budgets are matched by year and month, so setting a budget for month `7` applies only to July of the current year.
- CSV export does not currently escape commas within description fields — avoid commas in descriptions if exporting to CSV.

## License

This project is for personal learning purposes.