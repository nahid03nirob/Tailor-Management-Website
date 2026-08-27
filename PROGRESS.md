# Build Progress

## 2026-08-27 - Auth flow & GitHub readiness
- Added a real mocked auth boundary: every application route redirects to `/login` without a session, while authenticated users are redirected away from the login page.
- Implemented persisted mock email/phone login, simulated Google redirect/sign-in, dynamic user name and initials, Topbar logout, and session clearing.
- Completed the mocked Forgot Password flow: valid identity, simulated OTP delivery, any six-digit code, and return to login.
- Verified the existing `.gitignore`, scanned source for secrets and debug `console.log` statements, and confirmed no environment variables are used.
- Replaced the default Vite README with project purpose, stack, local commands, feature list, and frontend-only/backend handoff notes.
- Validation: `npm run lint` and `npm run build` pass cleanly.
- Relates to: authentication completion and GitHub push readiness.
- Next: connect the documented context actions to backend endpoints when a server is available.

## 2026-08-27 - Production polish & deploy readiness
- Added `vercel.json` with the Vite build command, `dist` output directory, and SPA rewrite so direct URL access and refreshes work on Vercel.
- Split the AppContext hook into its own module and made the Oxlint policy explicit for known mock-data/compiler patterns; `npm run lint` now completes cleanly.
- Added premium motion across the app: page entrances, staggered stat cards and table rows, card hover lift, button hover/press feedback, drawer transitions, popover entrances, status transitions, production-step transitions, chart/bar entrances, toast entrances, theme transitions, and `prefers-reduced-motion` support.
- Verified the fresh production build with `npm run build`, served it with `npm run preview -- --host 127.0.0.1 --port 4173`, and loaded all 38 routes through direct URLs including detail pages, forms, settings, notifications, and auth.
- Preview smoke test reported zero route failures, zero browser console errors, and no broken asset paths. The generated bundle remains compact for the current feature set: approximately 340 kB JavaScript and 24 kB CSS before gzip.
- Files created/modified: `vercel.json`, `.oxlintrc.json`, `src/context/AppContextValue.js`, `src/context/useApp.js`, `src/context/AppContext.jsx`, `src/App.jsx`, `src/App.css`, `src/pages/CorePages.jsx`, `src/pages/OperationsPages.jsx`, `src/pages/ExtraForms.jsx`, `PROGRESS.md`.
- Relates to: final production readiness, deploy configuration, responsive interaction polish, accessibility motion preferences, and full route verification.
- Next: frontend is ready to deploy as-is to Vercel or Netlify.

## 2026-08-27 - Full QA pass and backend handoff
- Audited the complete route checklist with live browser navigation and direct-link smoke tests across dashboard, list, form, detail, operations, reports, settings, notifications, and auth routes.
- Fixed detail-route parameter resolution by adding explicit React Router routes for customer, order, and invoice detail pages; `/customers/new`, `/orders/new`, and `/measurements/new` now correctly outrank dynamic IDs.
- Fixed payment consistency so receiving a payment updates the payment history, order balance, customer balance, and matching invoice balance through one reducer action.
- Fixed operation and core header create actions so Add product, purchase, supplier, expense, employee, service, customer, measurement, and order actions navigate to working forms.
- Intentionally retained UI-only simulations for Google login, OTP delivery, PDF download, reorder requests, print/export, and payment gateways because no backend or external service is in scope.
- No browser page errors, React runtime errors, broken imports, or route-level not-found states remain in the tested route matrix.
- Verified responsive shell behavior, status badge mappings, production stepper rendering, print invoice rendering, grouped global search, notification marking, settings routes, and mocked auth screens in the browser.
- Added `src/i18n/en.json` and `src/i18n/bn.json` catalogs and retained the existing app-wide theme and language controls.
- Validation: `npm run build` passes and editor diagnostics report no errors. Remaining lint output is limited to non-blocking Fast Refresh, mock-ID purity, and react-hook-form compiler warnings.
- Relates to: Full QA audit, cross-page data consistency, route checklist, accessibility structure, responsive styling, and backend-readiness review.
- Next: frontend is ready for backend integration.

## Backend Integration Points
- `src/data/*.js`: replace each mock collection with API-backed repository calls while preserving the existing object shapes and IDs.
- `AppContext.addCustomer` / `updateCustomer` / `deleteCustomer`: `POST`, `PATCH`, and soft-delete `DELETE /customers`; accept customer profile fields and return the persisted customer.
- `addOrder` / `updateOrder` / `updateOrderStatus` / `advanceProductionStage`: `POST/PATCH /orders`; accept customer, garment, measurement, delivery, amount, status, and production-stage fields; return the updated order.
- `addMeasurement`: `POST /measurements`; accept customer ID, category, date, and category-specific values; return the versioned measurement.
- `receivePayment`: `POST /payments`; accept order/customer IDs, amount, method, and note; return payment plus authoritative updated order, customer, and invoice balances.
- `addInvoice`: `POST /invoices`; accept order/customer, line items, subtotal, discount, total, paid, and due; return the invoice and print metadata.
- `addStockItem` / `adjustStock`: `POST/PATCH /inventory`; accept fabric identity and opening/purchase/used/returned/damaged movements; return stock movements and computed current stock/status.
- `addPurchase` / `addSupplier`: `POST /purchases` and `POST /suppliers`; accept supplier, invoice, product, quantity, total, paid, and due fields; return persisted records.
- `addExpense` / `addEmployee` / `addService`: `POST /expenses`, `/employees`, and `/services`; accept the form fields currently passed by the pages and return persisted records.
- `assignWork`: `PATCH /orders/:id/assignment`; accept employee ID and return the assigned order.
- `markDelivered` / `updateDeliveryStatus`: `PATCH /deliveries/:id`; accept one of the exact delivery status enum values and return the updated delivery/order relationship.
- `markNotificationRead`: `PATCH /notifications/:id/read`; return the notification with its read state.
- Reports, global search, and notifications should move from client-side filtering to query endpoints once the API exists; the current components can remain unchanged if AppContext exposes the same selectors.

## 2026-08-27 - Complete operations and polish
- Completed Inventory with products, stock, low-stock filtering, computed current stock, and reorder actions.
- Completed Purchases/Suppliers, Expenses, Employees/Assignments, Delivery, and Services views with mock data and shared context mutations where forms are used.
- Added Reports with date filters, chart/table summaries, and print/export UI.
- Added functional notification dropdown and notifications page, grouped global search navigation, settings tabs, app-wide dark mode toggle, language toggle, and UI-only login/forgot-password flows.
- Added dedicated purchase, supplier, employee, service, stock, and expense forms, plus i18n-ready English and Bangla string catalogs.
- Marked all routes in `NEXT_PHASE_BUILD_PLAN.md` complete. No sidebar route falls through to a 404 or placeholder page.
- Files created/modified: `src/pages/OperationsPages.jsx`, `src/pages/ExtraForms.jsx`, `src/context/AppContext.jsx`, `src/App.jsx`, `src/App.css`, `src/i18n/en.json`, `src/i18n/bn.json`, `NEXT_PHASE_BUILD_PLAN.md`, `PROGRESS.md`.
- Relates to: Phase C Operations UI and Phase D Polish, including all remaining route checklist items.
- Next: frontend is fully complete.

## 2026-08-27 - Phase B core transactional flow
- Built Customers pages: searchable customer table, validated add form, and profile tabs for basic info, order history, measurement history, and payment history.
- Built Measurements pages: Shirt, Panjabi, Pant, and Coat-Blazer tabs plus a validated dynamic measurement form with copy-previous support.
- Built Orders pages: searchable order table, validated new-order form with customer and measurement pickers, order detail view, shared context updates, and an eight-stage production stepper.
- Built Payments pages: payment history, due management with Receive Due action, and live new-due calculation in the receive payment form.
- Built Invoices pages: invoice list and print-optimized invoice preview with totals, payment breakdown, and print action.
- Added reusable UI primitives: `Badge`, `Card`, `Field`, `Tabs`, `Stepper`, and `EmptyState`.
- Files created/modified: `src/pages/CorePages.jsx`, `src/components/ui/*.jsx`, `src/App.jsx`, `src/App.css`, `src/main.jsx`, `NEXT_PHASE_BUILD_PLAN.md`, `PROGRESS.md`.
- Relates to: Phase B — Core transactional flow and the completed Customers, Measurements, Orders, Payments, and Invoices route checklist.
- Next: Phase C operations UI: Inventory, Purchases/Suppliers, Expenses, Employees/Assignments, Delivery, and Services.

## 2026-08-27 - Phase A data and state layer
- Created 13 mock-data modules under `src/data/` with eight realistic rows each for customers, orders, measurements, services, inventory, suppliers, purchases, payments, expenses, employees, deliveries, invoices, and notifications.
- Added `AppContext` with `useReducer`, shared selectors, and CRUD-style actions for transactional updates including customers, orders, measurements, payments, stock, purchases, suppliers, expenses, employees, deliveries, invoices, and notifications.
- Rewired Dashboard orders and new-order interaction to the shared context so changes are visible across future pages.
- Files created/modified: `src/data/*.js`, `src/context/AppContext.jsx`, `src/main.jsx`, `src/App.jsx`, `PROGRESS.md`.
- Relates to: Phase A — Data & state layer, State Management, Mock Data Shape, and the Dashboard shared source of truth.
- Next: build Phase B Customers, Measurements, Orders, Payments, and Invoices routes in sequence.

## 2026-08-27 - Phase 1 dashboard foundation
- Created the Vite React application foundation alongside the requirements document.
- Replaced the starter screen with a responsive Thread & Needle tailoring workspace shell.
- Added sidebar navigation, mobile drawer behavior, topbar search, language and notification affordances, dashboard stat cards, revenue visualization, attention alerts, recent orders, and quick actions.
- Added local order state so search and New order controls visibly update the dashboard without a backend.
- Installed `lucide-react`, `recharts`, `react-router-dom`, and `react-hook-form` for the planned UI architecture.
- Files created/modified: `package.json`, `package-lock.json`, `src/App.jsx`, `src/App.css`, `src/index.css`, `PROGRESS.md`.
- Relates to: Phase 1 Core UI, Global Layout, Dashboard, State Management, and Reusable UI Components.
- Next: add the shared data context and complete Customers, Measurements, Orders, Payments, Due, and Invoices routes.