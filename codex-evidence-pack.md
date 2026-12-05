# Codex Evidence Pack

**Prepared:** 5 December 2026  
**Workspace reviewed:** `ShopLedger-main` (Node.js / Express shop ledger)  
**Purpose:** A practical record of the tools available in this Codex session, what was actually used for this pack, what Codex can build, and evidence from this repository.

## Executive summary

Codex is an AI coding and work assistant that can inspect and edit a codebase, run commands, explain behavior, plan and implement features, debug failures, and produce supporting artifacts. In this session I used repository instructions and source code as evidence. I did not edit application code, run the app, or execute tests for this pack.

This workspace is a CommonJS Node.js and Express application for shop billing, inventory, customer credit (khata), and reporting. The evidence below describes capabilities demonstrated by files present in this checkout; it is not a claim that every feature is production-ready.

## Tools available in this session

| Tool | What it can do | Used for this pack? |
| --- | --- | --- |
| Workspace terminal (`exec_command`) | Read/search/edit files and run project commands such as Node, npm, Git, and scripts within permitted workspace boundaries | Yes: read project instructions, package metadata, and source files |
| Node REPL | Run JavaScript interactively and inspect computations | No |
| Web search (`web__run`) | Search and open public web pages when current external information is needed | No |
| Computer use (`mcp__cua_repl`) | Operate visible browser or desktop UI where available | No |
| Codex desktop app tools | Manage chats/projects/worktrees/attachments, open panels, and related app actions | Running summary only |
| Connected app plugins | Access supported external services when connected and relevant | No external app was used for this pack |

Tools are context-dependent: available connectors, permissions, and local dependencies can vary by session. Actions that publish, message people, or modify external services require suitable authorization and access.

## What I actually did

1. Read the repository's `AGENTS.md` instructions and `package.json`.
2. Inspected the Express entry point, API routes, business logic, browser UI entry page, and one existing test file.
3. Saved this report as a workspace artifact.

I did not inspect `data/db.json` contents, change application behavior, run tests, start the server, browse the web, or connect to external services.

## Repository evidence

| Capability evidenced by code | Evidence in this checkout |
| --- | --- |
| POS orders and order history | `routes/orders.js` accepts orders, validates product IDs and stock, applies coupons and pricing, supports khata billing, and cancels orders. |
| Inventory and reservations | `lib/inventory.js` computes sellable stock, checks availability, reserves units, and summarizes stock valuation / low stock. |
| GST-aware pricing | `lib/pricing.js` computes line pricing, allocates discounts, calculates per-item tax, and splits CGST/SGST; `lib/tax.js` maps HSN slabs. |
| Coupons | `lib/coupons.js` normalizes and validates coupons, enforces minimums and caps, and calculates discounts. |
| Customer credit ledger | `lib/ledger.js` maintains customer balances, charges khata orders, reverses canceled debits, and records settlements. |
| Printable invoice | `lib/invoice.js` computes invoice figures, renders printable HTML, escapes displayed text, and flags ledger/invoice total differences. `server.js` serves it at `/orders/:id/invoice`. A PDF route is explicitly unfinished in `server.js`. |
| Dashboard / GST reconciliation | `lib/reports.js` summarizes revenue, tax, discounts, credit receivables, stock, and compares order totals with invoice calculations; `routes/reports.js` exposes reports. |
| Browser UI | `public/index.html`, `public/js/app.js`, and `public/css/style.css` provide a browser-based interface. |
| Local persistence and audit log | `lib/store.js` reads/writes `data/db.json` and appends bounded audit entries. |
| Automated checks | `test/inventory.test.js` uses Node's built-in test runner to cover sellable-stock checks and cancellation stock restoration. |

Useful source links:

- [Project instructions](AGENTS.md)
- [Package scripts and dependencies](package.json)
- [Express application entry](server.js)
- [Order API and checkout flow](routes/orders.js)
- [Pricing calculations](lib/pricing.js)
- [Inventory rules](lib/inventory.js)
- [Customer ledger](lib/ledger.js)
- [Reporting and reconciliation](lib/reports.js)
- [Invoice rendering](lib/invoice.js)
- [Inventory tests](test/inventory.test.js)

## What Codex can develop

For this project, Codex can help implement or improve:

- POS workflows, product search, order validation, and order history filters.
- Inventory operations, reorder reports, stock imports, and reservation rules.
- GST, coupon, invoice, and reconciliation logic with regression cases.
- Customer records, credit limits, settlements, and ledger exports.
- API endpoints, validation, error handling, and authentication/authorization.
- Responsive browser UI, accessibility, and printable invoice layouts.
- Data migrations, import/export scripts, operational documentation, and deployment configuration.
- Tests, bug fixes, refactors, and review of changes against existing conventions.

Beyond this repository, the same coding workflow applies to many languages and frameworks. The exact stack depends on the repository and installed tools; for example, Codex can work with web services, command-line tools, data pipelines, desktop/mobile code, and documentation when the relevant source and runtime are available.

## Evidence-based boundaries

- The repository guide says `npm test` is a placeholder that exits with an error; it recommends `node --test` for the built-in suite. No verification command was run while preparing this pack.
- The invoice PDF endpoint is a commented-out unfinished route; the existing invoice output is printable HTML.
- Persistence in the inspected code is a local JSON file, not evidence of a production database deployment.
- The current config file includes an admin key value in source. Treat this as a security concern to review before deployment; this report does not reproduce the value.
- This is a code inspection, not a security audit, live-system check, or proof of production readiness.

## How to run the project

From the application directory, the repository instructions list:

```powershell
npm install
npm start
```

The server defaults to port 3000. The documented built-in test command is:

```powershell
node --test
```

The package's `npm test` script is currently a placeholder and is expected to fail until updated.

## Evidence provenance

Prepared from files in the local workspace on 5 December 2026. No internet sources or external app data were used. Claims about this repository are based on the linked source files; general capability descriptions refer to tools available in this Codex session and should not be read as a guarantee that every connector or permission is enabled in every environment.
