# 🧵 Tailor Management System — Frontend Specification (React + Tailwind)

> **Purpose:** Source-of-truth spec for a coding agent to build the **frontend only** — a React + Tailwind CSS web app for a tailoring shop. No backend/API implementation required; use mock/dummy data and local state so the UI is fully clickable and demo-able on its own.

---

## 📑 Table of Contents

0. [Tech Stack](#0-tech-stack)
1. [Project Structure](#1-project-structure)
2. [Design System](#2-design-system)
3. [Routing Map](#3-routing-map)
4. [Global Layout](#4-global-layout)
5. [Pages & Components](#5-pages--components)
6. [Status Enum Reference](#6-status-enum-reference)
7. [Mock Data Shape](#7-mock-data-shape)
8. [State Management](#8-state-management)
9. [Reusable UI Components](#9-reusable-ui-components)
10. [Non-Functional Requirements](#10-non-functional-requirements)
11. [Build Phases](#11-build-phases)
12. [Build Notes for Coding Agent](#12-build-notes-for-coding-agent)

---

## 0. Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 (Vite) |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Icons | lucide-react |
| Charts | recharts |
| Forms | react-hook-form |
| State | React Context + useReducer (or Zustand) |
| Data | Local mock data (JSON/JS arrays) — no backend calls |
| Language | বাংলা + English toggle (i18n-ready strings) |

> Backend/API/database are **out of scope** for this build — all data lives in mock files under `src/data/` and in-memory state, structured so it's easy to swap for real API calls later.

---

## 1. Project Structure

```
src/
├── assets/                # logo, icons, images
├── components/
│   ├── layout/             # Sidebar, Topbar, PageWrapper
│   ├── ui/                 # Button, Card, Badge, Modal, Table, Input, Select, Tabs
│   ├── dashboard/          # StatCard, AlertList, ChartBlock
│   ├── customer/           # CustomerTable, CustomerForm, CustomerProfileTabs
│   ├── measurement/         # MeasurementForm, MeasurementCard
│   ├── order/               # OrderTable, OrderForm, OrderStatusBadge, ProductionStepper
│   ├── inventory/           # StockTable, FabricForm
│   ├── payment/             # PaymentForm, DueTable
│   ├── invoice/             # InvoicePreview, InvoiceItemsTable
│   └── employee/            # EmployeeTable, WorkAssignmentCard
├── pages/
│   ├── Dashboard.jsx
│   ├── customers/ (List.jsx, Add.jsx, Profile.jsx)
│   ├── measurements/ (List.jsx, Add.jsx)
│   ├── orders/ (List.jsx, New.jsx, Detail.jsx)
│   ├── services/ (List.jsx)
│   ├── inventory/ (Products.jsx, Stock.jsx, LowStock.jsx)
│   ├── purchases/ (List.jsx, Suppliers.jsx)
│   ├── payments/ (Receive.jsx, History.jsx, Due.jsx)
│   ├── delivery/ (Today.jsx, Upcoming.jsx, Delivered.jsx)
│   ├── employees/ (List.jsx, Assignments.jsx)
│   ├── expenses/ (List.jsx)
│   ├── reports/ (Sales.jsx, Orders.jsx, Customers.jsx, ProfitLoss.jsx, Inventory.jsx)
│   ├── invoices/ (List.jsx, View.jsx)
│   ├── settings/ (Shop.jsx, User.jsx, System.jsx, Appearance.jsx)
│   └── auth/ (Login.jsx, ForgotPassword.jsx)
├── data/                    # mock data: customers.js, orders.js, employees.js, etc.
├── context/                 # AppContext, ThemeContext, LanguageContext
├── hooks/                   # useCustomers, useOrders, useMeasurements (read from context/mock data)
├── i18n/                    # bn.json, en.json
├── router.jsx
└── App.jsx
```

---

## 2. Design System

Use the `frontend-design` skill/guidance for distinctive styling — avoid generic default Tailwind look.

**Suggested tokens**
- **Primary color:** deep indigo or teal (shop-professional, not generic blue-500)
- **Accent:** warm gold/amber (tailoring/craft feel), used for CTAs and highlights
- **Status colors:** `Pending` = amber · `In Production` = blue · `Ready` = purple · `Delivered` = green · `Cancelled` = red
- **Typography:** clean sans-serif for UI (Inter/Manrope), keep Bangla text legible (Noto Sans Bengali)
- **Radius:** consistent `rounded-xl` for cards, `rounded-lg` for inputs/buttons
- **Shadows:** soft, subtle (`shadow-sm`/`shadow-md`) — avoid heavy drop shadows
- **Dark mode:** class-based (`dark:`) — full parity with Settings → Appearance toggle

---

## 3. Routing Map

| Path | Page |
|---|---|
| `/login` | Login |
| `/` | Dashboard |
| `/customers` | Customer List |
| `/customers/new` | Add Customer |
| `/customers/:id` | Customer Profile |
| `/measurements` | Measurement List |
| `/measurements/new` | Add Measurement |
| `/orders` | Order List (filter by status via query param) |
| `/orders/new` | New Order |
| `/orders/:id` | Order Detail (production stepper, items, payments) |
| `/services` | Service / Dress Management |
| `/inventory/products` | Products |
| `/inventory/stock` | Stock |
| `/inventory/low-stock` | Low Stock |
| `/purchases` | Purchase List |
| `/purchases/suppliers` | Suppliers |
| `/payments/receive` | Receive Payment |
| `/payments/history` | Payment History |
| `/payments/due` | Due Management |
| `/delivery/today` | Today's Delivery |
| `/delivery/upcoming` | Upcoming Delivery |
| `/delivery/delivered` | Delivered Orders |
| `/employees` | Employee List |
| `/employees/assignments` | Work Assignment |
| `/expenses` | Expense List |
| `/reports/*` | Sales / Orders / Customers / Profit-Loss / Inventory reports |
| `/invoices` | Invoice List |
| `/invoices/:id` | Invoice Preview / Print |
| `/settings/*` | Shop / User / System / Appearance |

All routes except `/login` are wrapped in a protected layout (`AuthGuard` — can be mocked as always-authenticated for now).

---

## 4. Global Layout

```
┌─────────────────────────────────────────────┐
│  Topbar: 🔎 Global Search | 🔔 | 🌐 বাংলা/EN | 👤 │
├───────────┬─────────────────────────────────┤
│           │                                 │
│  Sidebar  │        Page Content             │
│ (collapsible, icon+label, active state)     │
│           │                                 │
└───────────┴─────────────────────────────────┘
```

- **Sidebar:** matches [Sidebar Structure](#sidebar-structure) below, collapsible on mobile into a drawer.
- **Topbar:** global search input, notification bell with dropdown, language toggle, dark/light toggle, user menu.
- **PageWrapper:** consistent page title + breadcrumb + action button (e.g. "+ New Order") pattern across all list pages.

### Sidebar Structure
```
🏠 Dashboard
📦 Orders (All, New, Pending, In Production, Ready, Delivered, Cancelled)
👥 Customers (All, Add)
📏 Measurements (All, Add)
👔 Services (All, Categories, Pricing)
🧵 Inventory (Products, Stock, Low Stock, Stock History)
🛒 Purchases (Purchase, Suppliers, History)
💰 Payments (Receive, History, Due Management)
🚚 Delivery (Today, Upcoming, Delivered)
👨‍🔧 Employees (List, Work Assignment, Attendance)
💸 Expenses
📊 Reports (Sales, Orders, Customers, Profit/Loss, Inventory, Employees)
🧾 Invoices
🔔 Notifications
⚙️ Settings
```

---

## 5. Pages & Components

### 🏠 Dashboard
- 6–8 `StatCard`s: Today's Orders, Completed, Pending, Sales, Collection, Due, Expenses, Profit
- `AlertList`: color-coded alerts (delivery due, overdue, low stock, customer due)
- `QuickActionGrid`: New Order, Add Customer, Add Measurement, Receive Payment, Add Product, Delivery
- Charts (recharts): Daily/Monthly Sales (line), Order Status (pie/donut), Income vs Expense (bar), Most Ordered Dress (bar), Customer Growth (line)

### 👥 Customers
- `CustomerTable`: sortable/searchable, columns = ID, Name, Phone, Total Orders, Paid, Due, Status
- `CustomerForm`: Add/Edit modal or page (Name, Phone, Alt Phone, Address, Email, Gender, Type, Notes)
- `CustomerProfileTabs`: Basic Info · Order History · Measurement History · Payment History
- Actions: Edit, Delete (soft), New Order, Add Measurement, Receive Payment, Print Profile

### 📏 Measurements
- `MeasurementCategoryTabs`: Shirt / Panjabi / Pant / Coat-Blazer, each rendering the relevant field set
- `MeasurementForm`: dynamic fields per category, "Copy previous measurement" action, version history list
- `MeasurementCard`: compact display for use inside Order form and Customer profile

### 🧾 Orders
- `OrderTable`: filterable by `orderStatus`, searchable, columns = Order ID, Customer, Dress, Delivery Date, Status, Due
- `OrderForm` (New/Edit): customer select-or-create, dress type, quantity, linked measurement picker, fabric/design/color, delivery date, special instructions
- `OrderDetail` page: order summary + `ProductionStepper` (8-stage) + linked payments + print invoice button
- `ProductionStepper`: horizontal stepper component reflecting `productionStage`

### 👔 Services
- `ServiceTable` grouped by category (Men / Women / Others) with price, estimated time, status toggle
- `ServiceForm`: add/edit a service

### 🧵 Inventory
- `StockTable`: Fabric ID, Name, Color, Type, Supplier, Current Stock, Unit, status badge (`stockStatus`)
- `LowStockList`: filtered view with reorder CTA
- `FabricForm`: add/edit fabric/material with opening/purchase/used/returned/damaged fields (computed current stock)

### 🛒 Purchases
- `PurchaseTable`: Supplier, Invoice, Product, Qty, Total, Paid, Due
- `SupplierTable`: supplier directory
- `PurchaseForm`: new purchase entry

### 💰 Payments & Due
- `PaymentForm`: order total, previous due, current payment, method → computes new due live
- `PaymentHistoryTable`
- `DueTable`: customer-wise due with "Receive Due" action and "Print Statement"

### 🚚 Delivery
- Three tab views (Today / Upcoming / Delivered) reusing one `DeliveryTable` component filtered by `deliveryStatus`
- Status change dropdown per row (Pending → Ready → Out for Delivery → Delivered)

### 👨‍🔧 Employees
- `EmployeeTable`: ID, Name, Role, Phone, Salary, Status
- `WorkAssignmentBoard`: Kanban-style by production stage, cards show Order # + assigned tailor

### 💸 Expenses
- `ExpenseTable` + `ExpenseForm` (Category, Amount, Date, Description, Method)

### 📊 Reports
- Reusable `ReportFilterBar` (date range picker) + chart/table combo per report type
- Export/print button on every report view (UI only — wire to real export later)

### 🧾 Invoices
- `InvoiceList` table
- `InvoicePreview`: print-optimized layout (logo, customer, items table, subtotal/discount/total/paid/due), "Print" and "Download PDF" buttons

### 🔔 Notifications
- Dropdown from Topbar + full `/notifications` page listing all alerts with icons and timestamps

### 🔎 Global Search
- Topbar search input with debounced dropdown showing grouped results (Customers, Orders, Products, Suppliers)

### ⚙️ Settings
- Tabbed page: Shop Info · User Profile/Password · System (currency, date format, tax) · Appearance (theme, dark mode) · Language

### 🔐 Auth
- `Login` page: email/phone + password, "Continue with Google" button (UI only), Forgot Password link
- `ForgotPassword`: OTP-style input flow (UI only)

---

## 6. Status Enum Reference

Use these exact values everywhere for consistency (drive badge colors from this table):

| Field | Values | Badge Color |
|---|---|---|
| `orderStatus` | `Pending`, `In Production`, `Ready`, `Delivered`, `Cancelled` | amber / blue / purple / green / red |
| `productionStage` | `Order Received`, `Measurement Confirmed`, `Cutting`, `Sewing`, `Finishing`, `Quality Check`, `Ready`, `Delivered` | stepper progress |
| `deliveryStatus` | `Pending`, `Ready`, `Out for Delivery`, `Delivered`, `Cancelled` | amber / purple / blue / green / red |
| `paymentStatus` | `Unpaid`, `Partially Paid`, `Paid` | red / amber / green |
| `stockStatus` | `In Stock`, `Low Stock`, `Out of Stock` | green / amber / red |

---

## 7. Mock Data Shape

Keep files under `src/data/`, e.g.:

```js
// src/data/customers.js
export const customers = [
  {
    id: "C-1001",
    name: "Rahim Uddin",
    phone: "017xxxxxxxx",
    address: "Sirajganj",
    email: "",
    gender: "Male",
    type: "Regular",
    totalOrders: 5,
    totalPurchase: 12000,
    paid: 9000,
    due: 3000,
    lastOrder: "2026-08-20",
    status: "Active",
  },
];

// src/data/orders.js
export const orders = [
  {
    id: "ORD-1025",
    customerId: "C-1001",
    dressType: "Panjabi",
    quantity: 2,
    measurementId: "M-102",
    fabric: "Customer Provided",
    design: "",
    color: "White",
    orderDate: "2026-08-18",
    deliveryDate: "2026-08-30",
    orderStatus: "In Production",
    productionStage: "Sewing",
    total: 2400,
    paid: 1200,
    due: 1200,
  },
];
```

Mirror this pattern for `measurements.js`, `services.js`, `inventory.js`, `suppliers.js`, `purchases.js`, `payments.js`, `expenses.js`, `employees.js`, `deliveries.js`, `invoices.js`.

---

## 8. State Management

- Wrap the app in an `AppProvider` (React Context) holding: customers, orders, measurements, inventory, payments, employees, notifications — initialized from `src/data/*` mock files.
- Expose CRUD-style actions (`addCustomer`, `updateOrderStatus`, `receivePayment`, etc.) via `useReducer` so the UI behaves like a real app (add/edit/delete reflect instantly) even without a backend.
- Keep `ThemeContext` (light/dark) and `LanguageContext` (bn/en) separate from data context.
- Structure actions/selectors so swapping mock data for real API calls later only touches the context layer, not the components.

---

## 9. Reusable UI Components

Build a small internal UI kit in `src/components/ui/`:
- `Button` (primary/secondary/ghost/danger variants)
- `Card`
- `Badge` (status-aware, colors driven by [Status Enum Reference](#6-status-enum-reference))
- `Modal`
- `Table` (sortable, searchable, paginated wrapper)
- `Input`, `Select`, `DatePicker`, `Textarea`
- `Tabs`
- `Stepper` (used by ProductionStepper)
- `EmptyState`, `LoadingSkeleton`

---

## 10. Non-Functional Requirements

- **Responsive:** mobile-first; sidebar collapses to a drawer, tables become card lists on small screens.
- **Print-friendly:** Invoice, Due Statement, and Measurement sheets need dedicated print CSS (`@media print`).
- **Dark mode:** full parity across all pages.
- **i18n-ready:** all UI strings pulled from `src/i18n/bn.json` / `en.json`, never hardcoded inline.
- **Accessible:** proper labels on form inputs, keyboard-navigable tables/modals, sufficient color contrast for status badges.
- **No backend calls:** everything runs off mock data + Context state; structure code so real API integration later is a drop-in replacement.

---

## 11. Build Phases

**Phase 1 — Core UI**
Login → Dashboard → Customers → Measurements → Orders → Payments → Due → Invoices

**Phase 2 — Operations UI**
Inventory → Purchases → Suppliers → Expenses → Employees → Production Stepper → Delivery

**Phase 3 — Polish**
Reports & charts → Notifications page → Global Search → Settings → Dark mode / i18n toggle → Multi-branch UI (if needed)

---

## 12. Build Notes for Coding Agent

- This is a **React + Tailwind frontend-only** build — do not add a backend, database, or real API calls. Use the mock data pattern in [Mock Data Shape](#7-mock-data-shape).
- Build Phase 1 first as a fully clickable vertical slice before moving to Phase 2/3.
- Use the [Status Enum Reference](#6-status-enum-reference) values exactly, everywhere — don't invent new status strings per page.
- Favor a distinctive, professional visual identity (see [Design System](#2-design-system)) over generic default Tailwind styling.
- Keep components small and reusable via the `src/components/ui/` kit rather than repeating markup per page.
- Structure Context/state so it's trivial to later swap mock data for real API calls without touching page components.
