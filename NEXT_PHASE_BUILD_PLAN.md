# 🧵 Thread & Needle — Remaining Frontend Build Plan

> **For:** Coding agent (Claude Code / Cursor / etc.) continuing work on this repo
> **Status right now:** Only the **Dashboard** page is built (sidebar shell, topbar, stat cards, revenue chart, needs-attention list, recent orders, quick actions). Every other route in the sidebar (Orders, Customers, Measurements, Services, Inventory, Payments, Delivery, Employees, Expenses, Reports, Invoices, Settings) is either missing or a placeholder.
> **Goal of this task:** Make the **entire frontend fully clickable** — every sidebar link should lead to a real, working page built on mock data + local state, matching the visual language already established on the Dashboard (see screenshots / current `src/App.jsx`).
>
> This file is the actionable checklist. The full original spec (design tokens, mock data shapes, status enums, component list) lives in the project's Frontend Specification doc — read that first if it's present in the repo, then use this file to track and sequence the remaining work.

---

## 0. Ground rules (don't skip)

- **Frontend only.** No backend, no real API calls, no database. Everything reads/writes to mock data + React Context/useReducer state, structured so a real API can be swapped in later without touching page components.
- **Reuse the Dashboard's visual language.** Same color tokens (deep indigo/teal primary, warm gold/amber accent), same card style (`rounded-xl`, `shadow-sm`), same sidebar/topbar shell — do not restyle the shell per page.
- **Use the exact status enum values everywhere** (see §3). Never invent new status strings.
- **Every list page needs:** search/filter bar, sortable table (or card list on mobile), an empty state, and a primary "+ Add/New" action button in the page header — same pattern as the Dashboard's "New order" button.
- **Every form (Add/Edit) needs:** validation via `react-hook-form`, a Cancel + Save action pair, and on save it must update the shared Context state so the change is instantly visible elsewhere (e.g. adding a customer should make them selectable in the New Order form).
- **Responsive + dark mode** on every new page, matching Dashboard parity.
- **Bangla/English i18n-ready:** pull labels from `src/i18n/bn.json` / `en.json`, don't hardcode new strings inline.

---

## 1. Build order (do in this sequence)

### Phase A — Data & state layer (do this first, once)
- [x] Create `src/data/` mock files with eight realistic sample rows each across all planned domains.
- [x] Create `AppContext` (Context + `useReducer`) with shared CRUD and workflow actions.
- [x] Wire the existing Dashboard's local order state into the shared Context.
- [x] Set up the Phase B `react-router-dom` routes.

### Phase B — Core transactional flow (Phase 1 of original spec)
1. [x] `/customers` — CustomerTable + `/customers/new` — CustomerForm + `/customers/:id` — CustomerProfileTabs
2. [x] `/measurements` — MeasurementList with category tabs + `/measurements/new` — dynamic MeasurementForm and copy action
3. [x] `/orders` — searchable OrderTable + `/orders/new` — OrderForm + `/orders/:id` — OrderDetail with 8-stage ProductionStepper
4. [x] `/payments/receive` — live PaymentForm + `/payments/history` + `/payments/due` — DueTable with Receive Due action
5. [x] `/invoices` — InvoiceList + `/invoices/:id` — print-optimized InvoicePreview

### Phase C — Operations UI (Phase 2 of original spec)
6. [x] `/inventory/products`, `/inventory/stock`, `/inventory/low-stock` — StockTable + FabricForm with computed current stock and reorder CTA
7. [x] `/purchases`, `/purchases/suppliers` — PurchaseTable + SupplierTable + PurchaseForm
8. [x] `/expenses` — ExpenseTable + ExpenseForm
9. [x] `/employees`, `/employees/assignments` — EmployeeTable + Kanban-style WorkAssignmentBoard grouped by `productionStage`
10. [x] `/delivery/today`, `/delivery/upcoming`, `/delivery/delivered` — shared DeliveryTable with inline status change
11. [x] `/services` — ServiceTable grouped by category + ServiceForm

### Phase D — Polish (Phase 3 of original spec)
12. [x] `/reports/sales`, `/reports/orders`, `/reports/customers`, `/reports/profit-loss`, `/reports/inventory` — shared report filter, chart/table combo, and print action
13. [x] Notifications: functional Topbar bell dropdown + full `/notifications` page
14. [x] Global Search: functional grouped result dropdown for Customers, Orders, Products, and Suppliers
15. [x] `/settings/shop`, `/user`, `/system`, `/appearance` — tabbed settings page with local appearance controls
16. [x] `/login`, `/forgot-password` — UI-only auth screens with mocked always-authenticated app access

---

## 2. Full route checklist

| Route | Status |
|---|---|
| `/login` | ✅ |
| `/` (Dashboard) | ✅ built |
| `/customers`, `/customers/new`, `/customers/:id` | ✅ |
| `/measurements`, `/measurements/new` | ✅ |
| `/orders`, `/orders/new`, `/orders/:id` | ✅ |
| `/services` | ✅ |
| `/inventory/products`, `/stock`, `/low-stock` | ✅ |
| `/purchases`, `/purchases/suppliers` | ✅ |
| `/payments/receive`, `/history`, `/due` | ✅ |
| `/delivery/today`, `/upcoming`, `/delivered` | ✅ |
| `/employees`, `/employees/assignments` | ✅ |
| `/expenses` | ✅ |
| `/reports/*` (sales, orders, customers, profit-loss, inventory) | ✅ |
| `/invoices`, `/invoices/:id` | ✅ |
| `/settings/*` (shop, user, system, appearance) | ✅ |
| `/notifications` | ✅ |

---

## 3. Status enums (use exactly these values + colors)

| Field | Values | Badge Color |
|---|---|---|
| `orderStatus` | Pending, In Production, Ready, Delivered, Cancelled | amber / blue / purple / green / red |
| `productionStage` | Order Received, Measurement Confirmed, Cutting, Sewing, Finishing, Quality Check, Ready, Delivered | stepper progress |
| `deliveryStatus` | Pending, Ready, Out for Delivery, Delivered, Cancelled | amber / purple / blue / green / red |
| `paymentStatus` | Unpaid, Partially Paid, Paid | red / amber / green |
| `stockStatus` | In Stock, Low Stock, Out of Stock | green / amber / red |

---

## 4. Reusable UI kit (build once, use everywhere)

If not already present in `src/components/ui/`, add: `Button` (primary/secondary/ghost/danger), `Card`, `Badge` (status-aware, colors from §3), `Modal`, `Table` (sortable/searchable/paginated), `Input`, `Select`, `DatePicker`, `Textarea`, `Tabs`, `Stepper` (for ProductionStepper), `EmptyState`, `LoadingSkeleton`. Build every new page out of these instead of repeating markup.

---

## 5. Definition of done for this task

- Every sidebar link navigates to a real page (no 404s, no "coming soon" placeholders).
- Adding/editing data in any form is reflected instantly across the app (e.g. a new customer shows up in the Orders form's customer picker; receiving a payment updates the Due table and the customer's profile).
- All tables are searchable/sortable and have working empty states.
- Dark mode and the বাংলা/EN toggle both work on every new page, not just Dashboard.
- Mobile: sidebar collapses to a drawer and tables degrade to card lists.
- Print CSS works on Invoice, Due Statement, and Measurement sheet views.

---

## 6. Suggested log format

Keep appending to `PROGRESS.md` in the same style as the existing entry — date heading, bullet list of what was built, files touched, "Relates to" phase reference, and a "Next" line — so progress stays trackable across sessions.
