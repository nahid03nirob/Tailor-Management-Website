import { useMemo, useReducer, useState } from 'react'
import { AppContext } from './AppContextValue.js'
import { customers as initialCustomers } from '../data/customers'
import { orders as initialOrders } from '../data/orders'
import { measurements as initialMeasurements } from '../data/measurements'
import { services as initialServices } from '../data/services'
import { inventory as initialInventory } from '../data/inventory'
import { suppliers as initialSuppliers } from '../data/suppliers'
import { purchases as initialPurchases } from '../data/purchases'
import { payments as initialPayments } from '../data/payments'
import { expenses as initialExpenses } from '../data/expenses'
import { employees as initialEmployees } from '../data/employees'
import { deliveries as initialDeliveries } from '../data/deliveries'
import { invoices as initialInvoices } from '../data/invoices'
import { notifications as initialNotifications } from '../data/notifications'

const initialState = { customers: initialCustomers, orders: initialOrders, measurements: initialMeasurements, services: initialServices, inventory: initialInventory, suppliers: initialSuppliers, purchases: initialPurchases, payments: initialPayments, expenses: initialExpenses, employees: initialEmployees, deliveries: initialDeliveries, invoices: initialInvoices, notifications: initialNotifications }
const nextId = (prefix, items) => `${prefix}-${String(items.length + 1).padStart(4, '0')}`
const sessionKey = 'thread-and-needle.mock-session'
const readSession = () => {
  try { return JSON.parse(localStorage.getItem(sessionKey) || 'null') } catch { return null }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_CUSTOMER': return { ...state, customers: [action.payload, ...state.customers] }
    case 'UPDATE_CUSTOMER': return { ...state, customers: state.customers.map((item) => item.id === action.payload.id ? { ...item, ...action.payload } : item) }
    case 'DELETE_CUSTOMER': return { ...state, customers: state.customers.map((item) => item.id === action.payload ? { ...item, status: 'Inactive' } : item) }
    case 'ADD_ORDER': return { ...state, orders: [action.payload, ...state.orders] }
    case 'UPDATE_ORDER': return { ...state, orders: state.orders.map((item) => item.id === action.payload.id ? { ...item, ...action.payload } : item) }
    case 'UPDATE_ORDER_STATUS': return { ...state, orders: state.orders.map((item) => item.id === action.payload.id ? { ...item, orderStatus: action.payload.status } : item) }
    case 'ADVANCE_PRODUCTION': { const stages = ['Order Received', 'Measurement Confirmed', 'Cutting', 'Sewing', 'Finishing', 'Quality Check', 'Ready', 'Delivered']; return { ...state, orders: state.orders.map((item) => { if (item.id !== action.payload) return item; const index = stages.indexOf(item.productionStage); const stage = stages[Math.min(index + 1, stages.length - 1)]; return { ...item, productionStage: stage, orderStatus: stage === 'Delivered' ? 'Delivered' : stage === 'Ready' ? 'Ready' : stage === 'Order Received' ? 'Pending' : 'In Production' } }) } }
    case 'ADD_MEASUREMENT': return { ...state, measurements: [action.payload, ...state.measurements] }
    case 'ADD_PAYMENT': return { ...state, payments: [action.payload, ...state.payments], orders: state.orders.map((order) => order.id === action.payload.orderId ? { ...order, paid: order.paid + action.payload.amount, due: Math.max(0, order.due - action.payload.amount) } : order), customers: state.customers.map((customer) => customer.id === action.payload.customerId ? { ...customer, paid: customer.paid + action.payload.amount, due: Math.max(0, customer.due - action.payload.amount) } : customer), invoices: state.invoices.map((invoice) => invoice.orderId === action.payload.orderId ? { ...invoice, paid: invoice.paid + action.payload.amount, due: Math.max(0, invoice.due - action.payload.amount) } : invoice) }
    case 'ADD_INVOICE': return { ...state, invoices: [action.payload, ...state.invoices] }
    case 'ADD_STOCK': return { ...state, inventory: [action.payload, ...state.inventory] }
    case 'ADJUST_STOCK': return { ...state, inventory: state.inventory.map((item) => item.id === action.payload.id ? { ...item, ...action.payload } : item) }
    case 'ADD_PURCHASE': return { ...state, purchases: [action.payload, ...state.purchases] }
    case 'ADD_SUPPLIER': return { ...state, suppliers: [action.payload, ...state.suppliers] }
    case 'ADD_EXPENSE': return { ...state, expenses: [action.payload, ...state.expenses] }
    case 'ADD_EMPLOYEE': return { ...state, employees: [action.payload, ...state.employees] }
    case 'ASSIGN_WORK': return { ...state, orders: state.orders.map((item) => item.id === action.payload.orderId ? { ...item, assignedEmployeeId: action.payload.employeeId } : item) }
    case 'MARK_DELIVERED': return { ...state, deliveries: state.deliveries.map((item) => item.id === action.payload ? { ...item, deliveryStatus: 'Delivered' } : item), orders: state.orders.map((item) => item.id === action.payload ? { ...item, orderStatus: 'Delivered', productionStage: 'Delivered' } : item) }
    case 'UPDATE_DELIVERY_STATUS': return { ...state, deliveries: state.deliveries.map((item) => item.id === action.payload.id ? { ...item, deliveryStatus: action.payload.status } : item) }
    case 'ADD_SERVICE': return { ...state, services: [action.payload, ...state.services] }
    case 'MARK_NOTIFICATION_READ': return { ...state, notifications: state.notifications.map((item) => item.id === action.payload ? { ...item, read: true } : item) }
    default: return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [user, setUser] = useState(readSession)
  const signIn = (nextUser) => { localStorage.setItem(sessionKey, JSON.stringify(nextUser)); setUser(nextUser) }
  const signOut = () => { localStorage.removeItem(sessionKey); setUser(null) }
  const actions = useMemo(() => ({
    addCustomer: (data) => dispatch({ type: 'ADD_CUSTOMER', payload: { ...data, id: nextId('C', state.customers), totalOrders: 0, totalPurchase: 0, paid: 0, due: 0, status: 'Active' } }),
    updateCustomer: (data) => dispatch({ type: 'UPDATE_CUSTOMER', payload: data }),
    deleteCustomer: (id) => dispatch({ type: 'DELETE_CUSTOMER', payload: id }),
    addOrder: (data) => dispatch({ type: 'ADD_ORDER', payload: { ...data, id: nextId('ORD', state.orders), orderDate: data.orderDate || new Date().toISOString().slice(0, 10), orderStatus: 'Pending', productionStage: 'Order Received', paid: 0, due: data.total } }),
    updateOrder: (data) => dispatch({ type: 'UPDATE_ORDER', payload: data }),
    updateOrderStatus: (id, status) => dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { id, status } }),
    advanceProductionStage: (id) => dispatch({ type: 'ADVANCE_PRODUCTION', payload: id }),
    addMeasurement: (data) => dispatch({ type: 'ADD_MEASUREMENT', payload: { ...data, id: nextId('M', state.measurements), date: data.date || new Date().toISOString().slice(0, 10) } }),
    receivePayment: (data) => dispatch({ type: 'ADD_PAYMENT', payload: { ...data, id: nextId('PAY', state.payments), date: data.date || new Date().toISOString().slice(0, 10) } }),
    addInvoice: (data) => dispatch({ type: 'ADD_INVOICE', payload: { ...data, id: nextId('INV', state.invoices), date: data.date || new Date().toISOString().slice(0, 10) } }),
    addStockItem: (data) => dispatch({ type: 'ADD_STOCK', payload: data }),
    adjustStock: (data) => dispatch({ type: 'ADJUST_STOCK', payload: data }),
    addPurchase: (data) => dispatch({ type: 'ADD_PURCHASE', payload: data }), addSupplier: (data) => dispatch({ type: 'ADD_SUPPLIER', payload: data }), addExpense: (data) => dispatch({ type: 'ADD_EXPENSE', payload: data }), addEmployee: (data) => dispatch({ type: 'ADD_EMPLOYEE', payload: data }), addService: (data) => dispatch({ type: 'ADD_SERVICE', payload: data }), assignWork: (data) => dispatch({ type: 'ASSIGN_WORK', payload: data }), markDelivered: (id) => dispatch({ type: 'MARK_DELIVERED', payload: id }), updateDeliveryStatus: (id, status) => dispatch({ type: 'UPDATE_DELIVERY_STATUS', payload: { id, status } }), markNotificationRead: (id) => dispatch({ type: 'MARK_NOTIFICATION_READ', payload: id }),
  }), [state.customers, state.orders, state.measurements, state.payments, state.invoices])
  return <AppContext.Provider value={{ ...state, ...actions, user, signIn, signOut }}>{children}</AppContext.Provider>
}

