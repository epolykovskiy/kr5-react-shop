import { categories } from '../data/categories'

export function formatPrice(price) {
  return `${Number(price).toLocaleString('ru-RU')} руб.`
}

export function getCategoryTitle(categoryId) {
  const category = categories.find((item) => item.id === categoryId)
  return category ? category.title : 'Без категории'
}

export function resolveAssetUrl(path) {
  if (!path) return ''
  if (/^https?:\/\//.test(path) || path.startsWith('data:')) return path
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\/+/, '')}`
}

export function getDiscountPercent(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return 0
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
}

export function filterProducts(products, options = {}) {
  const query = (options.query || '').trim().toLowerCase()
  const category = options.category || 'all'
  const inStockOnly = Boolean(options.inStockOnly)

  return products.filter((product) => {
    const matchesQuery = !query || product.title.toLowerCase().includes(query)
    const matchesCategory = category === 'all' || product.category === category
    const matchesStock = !inStockOnly || product.isAvailable
    return matchesQuery && matchesCategory && matchesStock
  })
}

export function sortProducts(products, sort = 'default') {
  const list = [...products]

  switch (sort) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'title-asc':
      return list.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
    case 'title-desc':
      return list.sort((a, b) => b.title.localeCompare(a.title, 'ru'))
    default:
      return list
  }
}

export function paginate(items, page, perPage) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages)
  const start = (currentPage - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    totalPages,
    currentPage,
  }
}
