# Repository Guidelines

## Project Structure

This is a CommonJS Node.js and Express application for shop billing and inventory. `server.js` starts the app; `routes/` contains HTTP handlers; and `lib/` holds business logic for orders, inventory, pricing, tax, coupons, invoices, reports, and JSON persistence. The browser interface is in `public/` (`index.html`, `js/`, and `css/`). Architecture notes are in `docs/architecture.svg`, and the local data store is `data/db.json`.

Keep request and response handling in `routes/` and reusable business rules in `lib/`. Add automated tests under `test/`.

## Build, Run, and Test

- `npm install` installs dependencies from `package-lock.json`.
- `npm start` starts the server (`node server.js`); set `PORT` to change its port.
- `node --test` runs the tests using Node's built-in test runner.

The `npm test` script is currently a placeholder that exits with an error; use `node --test` instead.

## Coding Style

Follow the existing CommonJS style: `require`/`module.exports`, two-space indentation, semicolons, and the nearby naming patterns. Use lower camel case for variables and functions, and lowercase filenames such as `lib/inventory.js`. No formatter or linter is configured; keep changes focused and consistent with adjacent code.

## Testing Guidelines

Name tests `*.test.js` and use `node:test` with `node:assert/strict`. Add regression cases for changed behavior and relevant edge cases. Prefer in-memory fixtures when testing business logic. Run `node --test` from this project directory before submitting.

## Data and Configuration

`lib/store.js` reads and writes `data/db.json`. Preserve existing record shapes and defaults when changing persistence. Use a disposable data copy for manual scenarios that may write data, and never commit real customer data, credentials, or secrets. Put runtime settings in `config.js` or environment variables as appropriate.

## Commits and Pull Requests

Git history is unavailable in this checkout, so no repository-specific commit convention can be confirmed. Use a concise imperative subject, such as `Correct invoice tax totals`. A pull request should explain user impact, link an issue when available, report verification commands and outcomes, and include screenshots for interface changes.

## Additional Rules

- Keep changes focused; avoid unrelated refactors and new dependencies without a clear need.
- Do not use the live `data/db.json` for destructive or exploratory scenarios; use in-memory fixtures or a disposable copy.
- When changing billing logic, add regression coverage for totals, invoice line items, and GST calculations.
