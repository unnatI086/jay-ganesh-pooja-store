import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { PRODUCTS_STORAGE_KEY } from '../config'
import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products'

const ProductContext = createContext(null)

function loadStoredProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY)
    if (!raw) return DEFAULT_PRODUCTS
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed
    }
    return DEFAULT_PRODUCTS
  } catch {
    return DEFAULT_PRODUCTS
  }
}

function slugify(name) {
  return String(name || 'item')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(loadStoredProducts)

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [products])

  const addProduct = useCallback((data) => {
    const cleanVariants = (data.variants || [])
      .filter((v) => v.label?.trim() && Number(v.price) > 0)
      .map((v) => ({
        label: v.label.trim(),
        price: Number(v.price),
        mrp: Number(v.mrp) >= Number(v.price) ? Number(v.mrp) : Number(v.price),
      }))

    const primaryVariant = cleanVariants[0] || { label: 'Standard', price: 0, mrp: 0 }
    const baseSlug = slugify(data.name)
    const id = `${baseSlug}-${Date.now().toString(36).slice(-4)}`

    const nextProduct = {
      id,
      name: data.name.trim(),
      subtitle: data.subtitle?.trim() || `${data.category} Essential`,
      category: data.category,
      price: primaryVariant.price,
      mrp: primaryVariant.mrp,
      weight: primaryVariant.label,
      rating: 4.9,
      reviews: 12,
      popularity: 85,
      badge: data.badge?.trim() || '',
      stockStatus: data.stockStatus || 'In Stock',
      featured: false,
      isKit: data.category === 'Complete Pooja Kits',
      origin: data.origin?.trim() || 'Pune, Maharashtra',
      image: data.image?.trim() || '/images/pooja-kit-box.jpg',
      description:
        data.description?.trim() ||
        'Pure temple-grade offering packed fresh in small batches by Jay Ganesh Pooja Samagri.',
      includedItems: [primaryVariant.label],
      variants: cleanVariants.length > 0 ? cleanVariants : [primaryVariant],
      purityNotes: ['100% Pure & Natural', 'Packed fresh weekly'],
      howToUse: 'Store in a cool, dry place near your home mandir.',
    }

    setProducts((prev) => [nextProduct, ...prev])
    return nextProduct
  }, [])

  const updateProduct = useCallback((id, data) => {
    const cleanVariants = (data.variants || [])
      .filter((v) => v.label?.trim() && Number(v.price) > 0)
      .map((v) => ({
        label: v.label.trim(),
        price: Number(v.price),
        mrp: Number(v.mrp) >= Number(v.price) ? Number(v.mrp) : Number(v.price),
      }))

    const primaryVariant = cleanVariants[0]

    setProducts((prev) =>
      prev.map((product) => {
        if (product.id !== id) return product
        const nextVariants = cleanVariants.length > 0 ? cleanVariants : product.variants
        const nextPrimary = primaryVariant || nextVariants[0]
        return {
          ...product,
          name: data.name?.trim() || product.name,
          subtitle: data.subtitle?.trim() ?? product.subtitle,
          category: data.category || product.category,
          price: nextPrimary?.price ?? product.price,
          mrp: nextPrimary?.mrp ?? product.mrp,
          weight: nextPrimary?.label ?? product.weight,
          badge: data.badge?.trim() ?? '',
          stockStatus: data.stockStatus || product.stockStatus || 'In Stock',
          isKit: (data.category || product.category) === 'Complete Pooja Kits',
          image: data.image?.trim() || product.image,
          description: data.description?.trim() || product.description,
          variants: nextVariants,
        }
      })
    )
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id))
  }, [])

  const resetProducts = useCallback(() => {
    setProducts(DEFAULT_PRODUCTS)
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS))
    } catch {
      // Ignore storage errors
    }
  }, [])

  const poojaKits = useMemo(
    () => products.filter((p) => p.isKit || p.category === 'Complete Pooja Kits'),
    [products]
  )

  const value = useMemo(
    () => ({
      products,
      poojaKits,
      addProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
    }),
    [products, poojaKits, addProduct, updateProduct, deleteProduct, resetProducts]
  )

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return ctx
}
