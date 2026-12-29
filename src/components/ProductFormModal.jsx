import { useState } from 'react'
import { ChevronDown, Plus, Trash2, X } from 'lucide-react'
import { CATEGORIES } from '../data/products'
import { assetUrl } from '../utils/assetUrl'

const PRODUCT_CATEGORIES = CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id)

const STOCK_OPTIONS = ['In Stock', 'Low Stock', 'Out of Stock']

const IMAGE_PRESETS = [
  { label: 'Pooja Kit Box', url: '/images/pooja-kit-box.jpg' },
  { label: 'Kumkum Haldi Chandan', url: '/images/kumkum-haldi-chandan.jpg' },
  { label: 'Brass Aarti Thali', url: '/images/brass-aarti-thali.jpg' },
  { label: 'Brass Ganesh Idol', url: '/images/brass-ganesh.jpg' },
  { label: 'Copper Kalash Lota', url: '/images/copper-kalash.jpg' },
  { label: 'Incense & Dhoop', url: '/images/incense-dhoop.jpg' },
  { label: 'Havan Samagri', url: '/images/havan-samagri.jpg' },
  { label: 'A2 Cow Ghee', url: '/images/cow-ghee.jpg' },
]

export default function ProductFormModal({ initialProduct = null, onClose, onSave }) {
  const isEditing = Boolean(initialProduct)

  const [name, setName] = useState(initialProduct?.name || '')
  const [subtitle, setSubtitle] = useState(initialProduct?.subtitle || '')
  const [category, setCategory] = useState(initialProduct?.category || PRODUCT_CATEGORIES[0])
  const [badge, setBadge] = useState(initialProduct?.badge || '')
  const [stockStatus, setStockStatus] = useState(initialProduct?.stockStatus || 'In Stock')
  const [image, setImage] = useState(initialProduct?.image || IMAGE_PRESETS[0].url)
  const [description, setDescription] = useState(initialProduct?.description || '')
  const [variants, setVariants] = useState(
    initialProduct?.variants?.length
      ? initialProduct.variants.map((v) => ({
          label: v.label,
          price: String(v.price),
          mrp: String(v.mrp ?? v.price),
        }))
      : [
          { label: '100g', price: '150', mrp: '190' },
          { label: '250g', price: '340', mrp: '420' },
        ]
  )
  const [error, setError] = useState('')

  const handleVariantChange = (idx, field, value) => {
    setVariants((prev) => prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row)))
  }

  const addVariantRow = () => {
    setVariants((prev) => [...prev, { label: '', price: '', mrp: '' }])
  }

  const removeVariantRow = (idx) => {
    setVariants((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter a product name.')
      return
    }
    const validVariants = variants.filter((v) => v.label.trim() && Number(v.price) > 0)
    if (validVariants.length === 0) {
      setError('Please add at least one weight/size variant with a valid price.')
      return
    }

    setError('')
    onSave({
      name,
      subtitle,
      category,
      badge,
      stockStatus,
      image,
      description,
      variants: validVariants,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Edit Product' : 'Add New Product'}
    >
      <div
        className="animate-fade-in fixed inset-0 bg-[#2C1810]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-toast-in relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#EDE2D2] bg-[#FFFBF5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EDE2D2] bg-white px-6 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#7C2D12]">
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-xs text-[#8C705F]">
              Changes sync immediately to the live SETTU RITUALS Shop page.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6E5547] transition hover:bg-[#FAF3E8] hover:text-[#7C2D12]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto p-6">
          {error && (
            <div className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-xs font-medium text-[#991B1B]">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Pure Ashtagandha Tilak Powder"
                className="h-10 w-full rounded-xl border border-[#E6D8C5] bg-white px-3.5 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">Category *</label>
              <div className="relative flex h-10 w-full items-center justify-between rounded-xl border border-[#E6D8C5] bg-white px-3.5 text-sm text-[#3B261C] focus-within:border-[#D97706]">
                <span className="truncate">{category}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#8C705F]" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                >
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">
                Stock Status
              </label>
              <div className="relative flex h-10 w-full items-center justify-between rounded-xl border border-[#E6D8C5] bg-white px-3.5 text-sm text-[#3B261C] focus-within:border-[#D97706]">
                <span className="truncate">{stockStatus}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[#8C705F]" />
                <select
                  value={stockStatus}
                  onChange={(e) => setStockStatus(e.target.value)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                >
                  {STOCK_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">
                Festival / Badge Tag
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="e.g., Diwali Special, Bestseller, Pure"
                className="h-10 w-full rounded-xl border border-[#E6D8C5] bg-white px-3.5 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">
                Short Tagline
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g., Temple-Grade Pure Offering"
                className="h-10 w-full rounded-xl border border-[#E6D8C5] bg-white px-3.5 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
              />
            </div>
          </div>

          {/* Image URL + Preset Picker */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">Image URL</label>
            <div className="flex gap-3">
              <img
                src={assetUrl(image || '/images/pooja-kit-box.jpg')}
                alt="Preview"
                className="h-14 w-14 shrink-0 rounded-xl border border-[#EDE2D2] bg-[#FAF4EC] object-cover"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/images/pooja-kit-box.jpg or https://..."
                  className="h-10 w-full rounded-xl border border-[#E6D8C5] bg-white px-3.5 text-xs text-[#3B261C] focus:border-[#D97706] focus:outline-none"
                />
                <div className="flex flex-wrap gap-1.5">
                  {IMAGE_PRESETS.slice(0, 5).map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setImage(preset.url)}
                      className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium transition ${
                        image === preset.url
                          ? 'border-[#7C2D12] bg-[#7C2D12] text-white'
                          : 'border-[#E6D7C3] bg-white text-[#6E5547] hover:border-[#D97706]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Weight / Size Variants */}
          <div className="rounded-2xl border border-[#EDE2D2] bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7C2D12]">
                Weight / Size Variants &amp; Prices *
              </p>
              <button
                type="button"
                onClick={addVariantRow}
                className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-[11px] font-semibold text-[#7C2D12] transition hover:bg-[#FDE68A]"
              >
                <Plus className="h-3 w-3" />
                Add Variant
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {variants.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2">
                  <input
                    type="text"
                    value={row.label}
                    onChange={(e) => handleVariantChange(idx, 'label', e.target.value)}
                    placeholder="Size (e.g., 100g)"
                    className="col-span-5 h-9 rounded-lg border border-[#E6D8C5] bg-[#FFFBF5] px-3 text-xs focus:border-[#D97706] focus:outline-none"
                  />
                  <input
                    type="number"
                    min="1"
                    value={row.price}
                    onChange={(e) => handleVariantChange(idx, 'price', e.target.value)}
                    placeholder="Price ₹"
                    className="col-span-3 h-9 rounded-lg border border-[#E6D8C5] bg-[#FFFBF5] px-3 text-xs focus:border-[#D97706] focus:outline-none"
                  />
                  <input
                    type="number"
                    min="0"
                    value={row.mrp}
                    onChange={(e) => handleVariantChange(idx, 'mrp', e.target.value)}
                    placeholder="MRP ₹"
                    className="col-span-3 h-9 rounded-lg border border-[#E6D8C5] bg-[#FFFBF5] px-3 text-xs focus:border-[#D97706] focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={variants.length === 1}
                    onClick={() => removeVariantRow(idx)}
                    aria-label="Remove variant row"
                    className="col-span-1 flex h-9 items-center justify-center rounded-lg text-[#9C8272] transition hover:bg-[#FAF3E8] hover:text-[#800020] disabled:opacity-35"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#5C4336]">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe purity, ingredients, sourcing, and ideal rituals..."
              className="w-full resize-none rounded-xl border border-[#E6D8C5] bg-white px-3.5 py-2.5 text-sm text-[#3B261C] focus:border-[#D97706] focus:outline-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-[#EDE2D2] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#E6D7C3] bg-white px-5 py-2.5 text-xs font-semibold text-[#5C4336] transition hover:bg-[#FAF3E8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#7C2D12] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#5C1F0C]"
            >
              {isEditing ? 'Save Changes' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
