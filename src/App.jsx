import { useEffect, useMemo, useState } from 'react'
import { Bell, Box, CalendarDays, ChevronDown, ChevronRight, CircleDollarSign, ClipboardList, CreditCard, FileText, LayoutDashboard, Menu, Plus, Search, Settings, Shirt, Users, X } from 'lucide-react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import { useApp } from './context/useApp.js'
import { CustomerForm, CustomerProfile, CustomersPage, InvoiceView, InvoicesPage, MeasurementForm, MeasurementsPage, OrderDetail, OrderForm, OrdersPage, PaymentsPage } from './pages/CorePages.jsx'
import { AuthPage, DeliveryPage, EmployeesPage, ExpenseForm, ExpensesPage, InventoryPage, NotificationsPage, PurchasesPage, ReportsPage, ServicesPage, SettingsPage, StockForm } from './pages/OperationsPages.jsx'
import { EmployeeForm, PurchaseForm, ServiceForm, SupplierForm } from './pages/ExtraForms.jsx'

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard }, { label: 'Orders', icon: ClipboardList, count: 12 },
  { label: 'Customers', icon: Users }, { label: 'Measurements', icon: Shirt }, { label: 'Services', icon: Box },
  { label: 'Inventory', icon: Box }, { label: 'Payments', icon: CreditCard }, { label: 'Delivery', icon: CalendarDays },
  { label: 'Employees', icon: Users }, { label: 'Expenses', icon: CircleDollarSign }, { label: 'Reports', icon: FileText },
]

const revenueBars = [42, 58, 46, 70, 62, 79, 67, 88, 74, 93, 82, 96]

function App() {
  const { orders, customers, inventory, suppliers, notifications, markNotificationRead, addOrder: createOrder, user } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [activePage, setActivePage] = useState('Dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState('বাংলা')
  useEffect(() => { document.documentElement.classList.toggle('dark', darkMode); document.documentElement.lang = language === 'বাংলা' ? 'bn' : 'en' }, [darkMode, language])
  useEffect(() => { if (activePage === 'Orders' && location.pathname === '/') navigate('/orders') }, [activePage, location.pathname, navigate])
  const addOrder = () => createOrder({ customerId: 'C-1001', dressType: 'Panjabi', quantity: 1, fabric: 'Customer Provided', color: 'White', deliveryDate: '2026-09-02', total: 1500 })
  const visibleOrders = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim()
    if (!normalizedQuery) return orders
    return orders.filter((order) => {
      const customer = customers.find((item) => item.id === order.customerId)
      return Object.values(order).join(' ').toLowerCase().includes(normalizedQuery) || customer?.name.toLowerCase().includes(normalizedQuery)
    })
  }, [customers, orders, query])
  if (location.pathname === '/login') return user ? <Navigate to="/" replace /> : <AuthPage />
  if (location.pathname === '/forgot-password') return <AuthPage forgot />
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="app-shell">
      <aside className={`sidebar ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Shirt size={22} strokeWidth={2.4} /></div><div><strong>Thread &amp; Needle</strong><span>Tailor workspace</span></div><button className="icon-button sidebar-close" onClick={() => setIsSidebarOpen(false)} aria-label="Close menu"><X size={20} /></button></div>
        <nav className="sidebar-nav" aria-label="Main navigation"><p className="nav-label">Workspace</p>{navItems.map(({ label, icon: Icon, count }) => <button key={label} className={`nav-item ${activePage === label ? 'active' : ''}`} onClick={() => { setActivePage(label); setIsSidebarOpen(false); navigate(navPath(label)) }}><Icon size={18} /><span>{label}</span>{count && <em>{count}</em>}</button>)}<p className="nav-label nav-label-spaced">Manage</p><button className="nav-item" onClick={() => navigate('/invoices')}><FileText size={18} /><span>Invoices</span></button><button className="nav-item" onClick={() => navigate('/settings/shop')}><Settings size={18} /><span>Settings</span></button></nav>
        <div className="sidebar-footer"><div className="help-card"><span className="help-icon">?</span><div><strong>Need a hand?</strong><small>Visit the help center</small></div><ChevronRight size={16} /></div><div className="profile-mini"><div className="avatar avatar-sand">{user.initials}</div><div><strong>{user.name}</strong><small>Administrator</small></div><ChevronDown size={16} /></div></div>
      </aside>
      {isSidebarOpen && <button className="sidebar-scrim" onClick={() => setIsSidebarOpen(false)} aria-label="Close navigation" />}
      <main className="main-content">
        <header className="topbar"><button className="icon-button menu-toggle" onClick={() => setIsSidebarOpen(true)} aria-label="Open menu"><Menu size={21} /></button><div className="global-search"><div className="search-wrap"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search orders, customers..." aria-label="Search orders and customers" /><kbd>⌘ K</kbd></div>{query && <div className="search-results">{customers.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())).slice(0, 3).map((item) => <button key={item.id} onClick={() => navigate(`/customers/${item.id}`)}><Users size={14} /> Customer · {item.name}</button>)}{orders.filter((item) => item.id.toLowerCase().includes(query.toLowerCase())).slice(0, 3).map((item) => <button key={item.id} onClick={() => navigate(`/orders/${item.id}`)}><ClipboardList size={14} /> Order · {item.id}</button>)}{inventory.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())).slice(0, 2).map((item) => <button key={item.id} onClick={() => navigate('/inventory/products')}><Box size={14} /> Product · {item.name}</button>)}{suppliers.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())).slice(0, 2).map((item) => <button key={item.id} onClick={() => navigate('/purchases/suppliers')}><Users size={14} /> Supplier · {item.name}</button>)}</div>}</div><div className="topbar-actions"><button className="language-button" onClick={() => setLanguage(language === 'বাংলা' ? 'EN' : 'বাংলা')}>{language} <ChevronDown size={14} /></button><div className="notification-wrap"><button className="icon-button notification-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications"><Bell size={19} /><i /></button>{notificationsOpen && <div className="notification-popover">{notifications.slice(0, 4).map((item) => <button key={item.id} onClick={() => markNotificationRead(item.id)} className={item.read ? '' : 'unread'}><Bell size={14} /><span><strong>{item.title}</strong><small>{item.time}</small></span></button>)}<button className="text-button" onClick={() => { setNotificationsOpen(false); navigate('/notifications') }}>View all notifications</button></div>}</div><ProfileMenu user={user} darkMode={darkMode} setDarkMode={setDarkMode} /></div></header>
        <div className="page-content">
          {location.pathname === '/' ? <>
          <div className="page-heading"><div><p className="eyebrow">Thursday, 27 August 2026</p><h1>Good morning, {user.name.split(' ')[0]} <span>✦</span></h1><p className="muted">Here&apos;s what&apos;s happening in your shop today.</p></div><button className="primary-button" onClick={addOrder}><Plus size={18} /> New order</button></div>
          <section className="stat-grid" aria-label="Business overview"><StatCard label="Today's orders" value="24" change="+12.5%" note="vs yesterday" icon={ClipboardList} tone="teal" /><StatCard label="Total sales" value="৳ 18,640" change="+8.2%" note="vs yesterday" icon={CircleDollarSign} tone="gold" /><StatCard label="Pending orders" value="18" change="-4.8%" note="vs yesterday" icon={CalendarDays} tone="lavender" negative /><StatCard label="Total due" value="৳ 42,300" change="+2.4%" note="vs yesterday" icon={CreditCard} tone="rose" /></section>
          <section className="dashboard-grid"><article className="panel revenue-panel"><div className="panel-heading"><div><h2>Revenue overview</h2><p className="muted">Your earnings in the last 30 days</p></div><button className="select-button">This month <ChevronDown size={15} /></button></div><div className="chart-wrap"><div className="chart-y-axis"><span>৳ 20k</span><span>৳ 15k</span><span>৳ 10k</span><span>৳ 5k</span><span>৳ 0</span></div><div className="bar-chart">{revenueBars.map((height, index) => <div className="bar-column" key={index}><div className="bar" style={{ height: `${height}%` }} /><span>{['01 Aug', '', '05 Aug', '', '10 Aug', '', '15 Aug', '', '20 Aug', '', '25 Aug', ''][index]}</span></div>)}</div></div><div className="chart-legend"><span><i className="legend-dot sales-dot" />Sales</span><span><i className="legend-dot expenses-dot" />Expenses</span></div></article><article className="panel alert-panel"><div className="panel-heading"><div><h2>Needs attention</h2><p className="muted">A few things need your eyes</p></div><button className="text-button">View all <ChevronRight size={15} /></button></div><div className="alert-list"><AlertItem color="amber" title="3 deliveries due today" detail="Make sure these orders are ready" /><AlertItem color="rose" title="2 overdue payments" detail="Total outstanding ৳ 6,400" /><AlertItem color="violet" title="Low stock alert" detail="White cotton is below minimum" /></div></article></section>
          <section className="panel orders-panel"><div className="panel-heading"><div><h2>Recent orders</h2><p className="muted">Stay on top of your latest work</p></div><button className="text-button" onClick={() => setActivePage('Orders')}>View all <ChevronRight size={15} /></button></div><div className="table-scroll"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Item</th><th>Delivery date</th><th>Status</th><th className="align-right">Amount</th></tr></thead><tbody>{visibleOrders.slice(0, 4).map((order) => { const customer = customers.find((item) => item.id === order.customerId); const tone = order.orderStatus === 'Delivered' ? 'green' : order.orderStatus === 'Ready' ? 'violet' : order.orderStatus === 'Pending' ? 'amber' : 'blue'; return <tr key={order.id}><td><strong className="order-id">{order.id}</strong></td><td><div className="customer-cell"><span className={`avatar avatar-${tone}`}>{customer?.name.split(' ').map((part) => part[0]).join('')}</span>{customer?.name || 'New customer'}</div></td><td>{order.dressType}</td><td>{order.deliveryDate}</td><td><span className={`status status-${tone}`}><i />{order.orderStatus}</span></td><td className="align-right amount">৳ {order.due.toLocaleString()}</td></tr> })}</tbody></table></div></section>
          <section className="quick-actions"><div><h2>Quick actions</h2><p className="muted">Common tasks, one click away</p></div><div className="action-grid"><QuickAction icon={Plus} label="Add new order" onClick={addOrder} /><QuickAction icon={Users} label="Add customer" onClick={() => navigate('/customers/new')} /><QuickAction icon={Shirt} label="Add measurement" onClick={() => navigate('/measurements/new')} /><QuickAction icon={CreditCard} label="Receive payment" onClick={() => navigate('/payments/receive')} /></div></section>
          </> : <PageRoute />}
        </div>
      </main>
    </div>
  )
}

function PageRoute() {
  return <Routes><Route path="/customers/new" element={<CustomerForm />} /><Route path="/orders/new" element={<OrderForm />} /><Route path="/measurements/new" element={<MeasurementForm />} /><Route path="/customers/:id" element={<CustomerProfile />} /><Route path="/orders/:id" element={<OrderDetail />} /><Route path="/invoices/:id" element={<InvoiceView />} /><Route path="*" element={<LegacyPageRoute />} /></Routes>
}

function LegacyPageRoute() {
  const { pathname } = useLocation()
  if (pathname === '/customers') return <CustomersPage />
  if (pathname === '/customers/new') return <CustomerForm />
  if (pathname.startsWith('/customers/')) return <CustomerProfile />
  if (pathname === '/measurements') return <MeasurementsPage />
  if (pathname === '/measurements/new') return <MeasurementForm />
  if (pathname === '/orders') return <OrdersPage />
  if (pathname === '/orders/new') return <OrderForm />
  if (pathname.startsWith('/orders/')) return <OrderDetail />
  if (pathname === '/payments/receive') return <PaymentsPage mode="receive" />
  if (pathname === '/payments/due') return <PaymentsPage mode="due" />
  if (pathname === '/payments/history') return <PaymentsPage />
  if (pathname === '/invoices') return <InvoicesPage />
  if (pathname.startsWith('/invoices/')) return <InvoiceView />
  if (pathname === '/inventory/products') return <InventoryPage />
  if (pathname === '/inventory/stock') return <InventoryPage mode="stock" />
  if (pathname === '/inventory/low-stock') return <InventoryPage mode="low-stock" />
  if (pathname === '/inventory/stock/new') return <StockForm />
  if (pathname === '/purchases') return <PurchasesPage />
  if (pathname === '/purchases/suppliers') return <PurchasesPage suppliersOnly />
  if (pathname === '/purchases/new') return <PurchaseForm />
  if (pathname === '/purchases/suppliers/new') return <SupplierForm />
  if (pathname === '/expenses') return <ExpensesPage />
  if (pathname === '/expenses/new') return <ExpenseForm />
  if (pathname === '/employees') return <EmployeesPage />
  if (pathname === '/employees/assignments') return <EmployeesPage assignments />
  if (pathname === '/employees/new') return <EmployeeForm />
  if (pathname === '/delivery/today') return <DeliveryPage filter="today" />
  if (pathname === '/delivery/upcoming') return <DeliveryPage filter="upcoming" />
  if (pathname === '/delivery/delivered') return <DeliveryPage filter="delivered" />
  if (pathname === '/services') return <ServicesPage />
  if (pathname === '/services/new') return <ServiceForm />
  if (pathname.startsWith('/reports/')) return <ReportsPage type={pathname.split('/')[2] || 'sales'} />
  if (pathname === '/notifications') return <NotificationsPage />
  if (pathname.startsWith('/settings/')) return <SettingsPage section={pathname.split('/')[2] || 'shop'} />
  return <EmptyRoute />
}

function navPath(label) { const paths = { Dashboard: '/', Orders: '/orders', Customers: '/customers', Measurements: '/measurements', Services: '/services', Inventory: '/inventory/products', Payments: '/payments/history', Delivery: '/delivery/today', Employees: '/employees', Expenses: '/expenses', Reports: '/reports/sales' }; return paths[label] || '/' }

function EmptyRoute() { return <div className="panel"><h2>Page not found</h2><p className="muted">Use the workspace navigation to continue.</p></div> }

function StatCard({ label, value, change, note, icon: Icon, tone, negative }) { return <article className="stat-card"><div className={`stat-icon stat-icon-${tone}`}><Icon size={19} /></div><p>{label}</p><div className="stat-value">{value}</div><div className={`stat-change ${negative ? 'negative' : ''}`}>{change} <span>{note}</span></div></article> }
function AlertItem({ color, title, detail }) { return <div className="alert-item"><span className={`alert-icon alert-${color}`}><Bell size={16} /></span><div><strong>{title}</strong><small>{detail}</small></div><ChevronRight size={17} className="alert-arrow" /></div> }
function QuickAction({ icon: Icon, label, onClick }) { return <button className="quick-action" onClick={onClick}><span><Icon size={18} /></span>{label}<ChevronRight size={15} /></button> }
function ProfileMenu({ user, darkMode, setDarkMode }) { const { signOut } = useApp(); const navigate = useNavigate(); const [open, setOpen] = useState(false); return <div className="profile-menu"><button className="avatar avatar-teal" onClick={() => setOpen(!open)} aria-label="Open user menu" aria-expanded={open}>{user.initials}</button>{open && <div className="profile-popover"><strong>{user.name}</strong><small>{user.identity}</small><button onClick={() => setDarkMode(!darkMode)}>Toggle dark mode</button><button onClick={() => { signOut(); navigate('/login', { replace: true }) }}>Log out</button></div>}</div> }

export default App
