import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronDown,
  Clock,
  Eye,
  EyeOff,
  IndianRupee,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import BrandLogo from '../components/BrandLogo'
import ProductFormModal from '../components/ProductFormModal'
import { ADMIN_DEMO_PASSWORD, ADMIN_SESSION_KEY } from '../config'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { formatINR } from '../data/products'
import { assetUrl } from '../utils/assetUrl'
import {
  ORDER_STATUSES,
  buildCustomerWhatsAppReplyUrl,
  formatOrderTimestamp,
  getStoredOrders,
  updateOrderStatus,
} from '../utils/orders'

const STATUS_STYLES = {
  'Pending Confirmation': 'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
  Confirmed: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
  Packed: 'bg-[#EDE9FE] text-[#5B21B6] border-[#C4B5FD]',
  Dispatched: 'bg-[#FFEDD5] text-[#9A3412] border-[#FDBA74]',
  Delivered: 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]',
  Cancelled: 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]',
}

function getInitialAuth() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts } = useProducts()
  const { showToast } = useCart()

  const [isAuthenticated, setIsAuthenticated] = useState(getInitialAuth)
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')

  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState(() => getStoredOrders())
  const [statusFilter, setStatusFilter] = useState('all')
  const [orderSearch, setOrderSearch] = useState('')
  const [productSearch, setProductSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  const handleLogin = (e) => {
    e.preventDefault()
    if (password === ADMIN_DEMO_PASSWORD) {
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true')
      } catch {
        // Ignore session storage errors
      }
      setIsAuthenticated(true)
      setAuthError('')
      setOrders(getStoredOrders())
    } else {
      setAuthError('Incorrect admin password. Please try again.')
    }
  }

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY)
    } catch {
      // Ignore errors
    }
    setIsAuthenticated(false)
    setPassword('')
  }

  const refreshOrders = () => {
    setOrders(getStoredOrders())
    showToast('Orders refreshed', 'info')
  }

  const handleStatusChange = (orderId, nextStatus) => {
    const updated = updateOrderStatus(orderId, nextStatus)
    setOrders(updated)
    showToast(`Order #${orderId} updated to ${nextStatus}`)
  }

  const handleOpenAddProduct = () => {
    setEditingProduct(null)
    setModalOpen(true)
  }

  const handleOpenEditProduct = (product) => {
    setEditingProduct(product)
    setModalOpen(true)
  }

  const handleSaveProduct = (formData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData)
      showToast(`Updated "${formData.name}"`)
    } else {
      addProduct(formData)
      showToast(`Added "${formData.name}" to the Shop`)
    }
    setModalOpen(false)
    setEditingProduct(null)
  }

  const handleDeleteProduct = (product) => {
    deleteProduct(product.id)
    showToast(`Deleted "${product.name}"`, 'info')
  }

  const handleResetCatalog = () => {
    resetProducts()
    showToast('Catalog restored to default 18 items', 'info')
  }

  // KPI metrics
  const kpis = useMemo(() => {
    const totalOrders = orders.length
    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + Number(o.grandTotal || 0), 0)
    const pendingCount = orders.filter((o) => o.status === 'Pending Confirmation').length
    const totalProducts = products.length
    return { totalOrders, totalRevenue, pendingCount, totalProducts }
  }, [orders, products])

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase()
    return orders.filter((order) => {
      if (statusFilter !== 'all' && order.status !== statusFilter) return false
      if (!q) return true
      const haystack = [
        order.orderId,
        order.customer?.fullName,
        order.customer?.phone,
        order.customer?.city,
        order.source,
        ...(order.items || []).map((i) => i.name),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [orders, statusFilter, orderSearch])

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase()
    if (!q) return products
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.badge || '').toLowerCase().includes(q)
    )
  }, [products, productSearch])

  // Login screen
  if (!isAuthenticated) {
    return (
      <div className="bg-lotus-subtle flex min-h-[75vh] items-center justify-center bg-[#FFFBF5] px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#EDE2D2] bg-white p-8 shadow-lg shadow-[#7C2D12]/6 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <BrandLogo size="lg" />
            <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#92400E]">
              <Lock className="h-3 w-3" />
              Store Admin Portal
            </div>
            <h1 className="mt-3 font-serif text-2xl font-bold text-[#7C2D12]">Admin Sign In</h1>
            <p className="mt-1.5 text-sm text-[#6E5547]">
              Enter your store password to manage orders, statuses, and products.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-[#5C4336]"
              >
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="h-11 w-full rounded-xl border border-[#E6D8C5] bg-[#FFFBF5] pl-4 pr-11 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C705F] hover:text-[#7C2D12]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2 text-xs font-medium text-[#991B1B]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center rounded-full bg-[#7C2D12] text-sm font-semibold text-white shadow-md shadow-[#7C2D12]/20 transition hover:bg-[#5C1F0C]"
            >
              Sign In to Dashboard
            </button>
          </form>

          <p className="mt-5 rounded-xl bg-[#FAF3E8] px-3.5 py-2.5 text-center text-[11.5px] text-[#6E5547]">
            Demo password: <strong className="font-mono text-[#7C2D12]">{ADMIN_DEMO_PASSWORD}</strong>
            <br />
            <span className="text-[10.5px] text-[#9A7D6A]">
              Frontend demo auth only — use Supabase/Firebase for production.
            </span>
          </p>

          <div className="mt-4 text-center">
            <Link to="/" className="text-xs font-semibold text-[#7C2D12] hover:text-[#D97706]">
              ← Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FFFBF5] pb-20">
      {/* Admin Header */}
      <section className="border-b border-[#EDE2D2] bg-[#FAF3E8]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
              SETTU RITUALS Control Panel
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-[#7C2D12]">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/shop"
              className="inline-flex h-10 items-center rounded-full border border-[#E6D7C3] bg-white px-4 text-xs font-semibold text-[#7C2D12] transition hover:border-[#D97706]"
            >
              View Live Shop
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#7C2D12] px-4 text-xs font-semibold text-white transition hover:bg-[#5C1F0C]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* 4 KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: 'Total Orders',
              value: kpis.totalOrders,
              icon: ShoppingBag,
              hint: 'Saved in localStorage',
            },
            {
              label: 'Total Revenue',
              value: formatINR(kpis.totalRevenue),
              icon: IndianRupee,
              hint: 'Excludes cancelled orders',
            },
            {
              label: 'Pending Confirmations',
              value: kpis.pendingCount,
              icon: Clock,
              hint: 'Awaiting WhatsApp / call',
              highlight: kpis.pendingCount > 0,
            },
            {
              label: 'Total Products',
              value: kpis.totalProducts,
              icon: Package,
              hint: 'Live across Shop page',
            },
          ].map(({ label, value, icon: Icon, hint, highlight }) => (
            <div
              key={label}
              className={`rounded-2xl border bg-white p-5 transition ${
                highlight
                  ? 'border-[#D97706]/50 shadow-sm shadow-[#D97706]/10'
                  : 'border-[#EDE2D2]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-medium text-[#6E5547]">{label}</p>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </div>
              <p className="mt-2 font-serif text-2xl font-bold text-[#7C2D12] sm:text-3xl">
                {value}
              </p>
              <p className="mt-1 text-[11px] text-[#9A7D6A]">{hint}</p>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#EDE2D2]">
          <div className="flex gap-2">
            {[
              { id: 'orders', label: `Orders Management (${orders.length})` },
              { id: 'products', label: `Products Management (${products.length})` },
            ].map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 px-4 pb-3 text-sm font-semibold transition ${
                    isActive
                      ? 'border-[#D97706] text-[#7C2D12]'
                      : 'border-transparent text-[#8C705F] hover:text-[#7C2D12]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {activeTab === 'products' && (
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleResetCatalog}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E6D7C3] bg-white px-3.5 text-xs font-semibold text-[#6E5547] transition hover:text-[#7C2D12]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={handleOpenAddProduct}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#7C2D12] px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-[#5C1F0C]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add New Product
              </button>
            </div>
          )}
        </div>

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="mt-6 space-y-4">
            {/* Toolbar */}
            <div className="flex flex-col gap-3 rounded-2xl border border-[#EDE2D2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C705F]" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search ID, name, phone..."
                  className="h-10 w-full rounded-full border border-[#E6D8C5] bg-[#FFFBF5] pl-10 pr-4 text-xs text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative inline-flex h-10 items-center justify-between gap-2 rounded-full border border-[#E6D8C5] bg-[#FFFBF5] px-4 text-xs font-medium text-[#3B261C]">
                  <span className="whitespace-nowrap">
                    {statusFilter === 'all' ? 'All Statuses' : statusFilter}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#8C705F]" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter orders by status"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  >
                    <option value="all">All Statuses</option>
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={refreshOrders}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E6D7C3] bg-white px-4 text-xs font-semibold text-[#7C2D12] transition hover:bg-[#FAF3E8]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </button>
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#D9C5AD] bg-white px-6 py-16 text-center">
                <ShoppingBag className="mx-auto h-10 w-10 text-[#D97706]" />
                <h2 className="mt-3 font-serif text-xl font-semibold text-[#7C2D12]">
                  {orders.length === 0 ? 'No orders yet' : 'No matching orders found'}
                </h2>
                <p className="mx-auto mt-1 max-w-sm text-sm text-[#6E5547]">
                  {orders.length === 0
                    ? 'Orders placed via the website checkout or WhatsApp button appear here automatically.'
                    : 'Try clearing your search or status filter.'}
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[920px] border-collapse text-left text-xs">
                    <thead className="border-b border-[#EDE2D2] bg-[#FAF3E8] text-[11px] font-semibold uppercase tracking-wider text-[#7C2D12]">
                      <tr>
                        <th className="px-4 py-3.5">Order ID</th>
                        <th className="px-4 py-3.5">Customer</th>
                        <th className="px-4 py-3.5">Phone</th>
                        <th className="px-4 py-3.5">Items Summary</th>
                        <th className="px-4 py-3.5">Total</th>
                        <th className="px-4 py-3.5">Source</th>
                        <th className="px-4 py-3.5">Date</th>
                        <th className="px-4 py-3.5">Status</th>
                        <th className="px-4 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4EAE0]">
                      {filteredOrders.map((order) => {
                        const statusClass =
                          STATUS_STYLES[order.status] ||
                          'bg-[#FAF3E8] text-[#7C2D12] border-[#E6D7C3]'
                        const itemSummary = (order.items || [])
                          .map((i) => `${i.name} (${i.variant}) × ${i.quantity}`)
                          .join(', ')

                        return (
                          <tr key={order.orderId} className="align-top transition hover:bg-[#FFFBF5]">
                            <td className="px-4 py-3.5 font-bold text-[#7C2D12]">
                              {order.orderId}
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-semibold text-[#3B261C]">
                                {order.customer?.fullName || 'Guest (WhatsApp)'}
                              </p>
                              {order.customer?.city && (
                                <p className="text-[11px] text-[#8C705F]">{order.customer.city}</p>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-[#5C4336]">
                              {order.customer?.phone || '—'}
                            </td>
                            <td className="max-w-[240px] px-4 py-3.5 text-[#5C4336]">
                              <p className="line-clamp-2 leading-relaxed">{itemSummary}</p>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 font-bold text-[#7C2D12]">
                              {formatINR(order.grandTotal)}
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                                  order.source === 'WhatsApp'
                                    ? 'bg-[#DCFCE7] text-[#166534]'
                                    : 'bg-[#FAF3E8] text-[#7C2D12]'
                                }`}
                              >
                                {order.source}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-[#6E5547]">
                              {formatOrderTimestamp(order.timestamp)}
                            </td>
                            <td className="px-4 py-3.5">
                              <div
                                className={`relative inline-flex h-8 items-center justify-between gap-1.5 rounded-full border px-3 text-[11px] font-semibold ${statusClass}`}
                              >
                                <span className="whitespace-nowrap">{order.status}</span>
                                <ChevronDown className="h-3 w-3 shrink-0 opacity-75" />
                                <select
                                  value={order.status}
                                  onChange={(e) =>
                                    handleStatusChange(order.orderId, e.target.value)
                                  }
                                  aria-label={`Change status for order ${order.orderId}`}
                                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                >
                                  {ORDER_STATUSES.map((s) => (
                                    <option key={s} value={s}>
                                      {s}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-right">
                              <a
                                href={buildCustomerWhatsAppReplyUrl(order)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#15803D] px-3 text-[11px] font-semibold text-white transition hover:bg-[#166534]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                Reply on WhatsApp
                              </a>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-col gap-3 rounded-2xl border border-[#EDE2D2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C705F]" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products, category, tag..."
                  className="h-10 w-full rounded-full border border-[#E6D8C5] bg-[#FFFBF5] pl-10 pr-4 text-xs text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
              </div>
              <p className="text-xs text-[#6E5547]">
                Showing <strong className="text-[#7C2D12]">{filteredProducts.length}</strong> of{' '}
                {products.length} products
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#EDE2D2] bg-white shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                  <thead className="border-b border-[#EDE2D2] bg-[#FAF3E8] text-[11px] font-semibold uppercase tracking-wider text-[#7C2D12]">
                    <tr>
                      <th className="px-4 py-3.5">Product</th>
                      <th className="px-4 py-3.5">Category</th>
                      <th className="px-4 py-3.5">Variants &amp; Prices</th>
                      <th className="px-4 py-3.5">Stock</th>
                      <th className="px-4 py-3.5">Tag</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F4EAE0]">
                    {filteredProducts.map((product) => {
                      const stock = product.stockStatus || 'In Stock'
                      return (
                        <tr key={product.id} className="align-middle transition hover:bg-[#FFFBF5]">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={assetUrl(product.image)}
                                alt={product.name}
                                className="h-12 w-12 shrink-0 rounded-xl border border-[#EDE2D2] bg-[#FAF4EC] object-cover"
                              />
                              <div className="min-w-0">
                                <p className="font-serif text-sm font-semibold text-[#3B261C]">
                                  {product.name}
                                </p>
                                <p className="truncate text-[11px] text-[#8C705F]">
                                  {product.subtitle}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-medium text-[#5C4336]">
                            {product.category}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1.5">
                              {(product.variants || []).map((v) => (
                                <span
                                  key={v.label}
                                  className="rounded-lg border border-[#EDE2D2] bg-[#FFFBF5] px-2 py-0.5 text-[10.5px] font-medium text-[#5C4336]"
                                >
                                  {v.label}: <strong className="text-[#7C2D12]">{formatINR(v.price)}</strong>
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                                stock === 'Out of Stock'
                                  ? 'bg-[#FEE2E2] text-[#991B1B]'
                                  : stock === 'Low Stock'
                                  ? 'bg-[#FEF3C7] text-[#92400E]'
                                  : 'bg-[#DCFCE7] text-[#166534]'
                              }`}
                            >
                              {stock}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {product.badge ? (
                              <span className="inline-flex rounded-full bg-[#D97706] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                                {product.badge}
                              </span>
                            ) : (
                              <span className="text-[#9C8272]">—</span>
                            )}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleOpenEditProduct(product)}
                                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#E6D7C3] bg-white px-3 text-[11px] font-semibold text-[#7C2D12] transition hover:border-[#D97706] hover:bg-[#FAF3E8]"
                              >
                                <Pencil className="h-3 w-3" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(product)}
                                aria-label={`Delete ${product.name}`}
                                className="inline-flex h-8 items-center gap-1 rounded-full border border-[#FECACA] bg-white px-3 text-[11px] font-semibold text-[#991B1B] transition hover:bg-[#FEF2F2]"
                              >
                                <Trash2 className="h-3 w-3" />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <ProductFormModal
          initialProduct={editingProduct}
          onClose={() => {
            setModalOpen(false)
            setEditingProduct(null)
          }}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  )
}
