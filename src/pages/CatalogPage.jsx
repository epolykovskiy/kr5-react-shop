import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CatalogControls } from '../components/CatalogControls'
import { Pagination } from '../components/Pagination'
import { ProductList } from '../components/ProductList'
import { categories } from '../data/categories'
import { useProducts } from '../hooks/useProducts'
import { filterProducts, paginate, sortProducts } from '../utils/productUtils'

const PAGE_SIZE = 6
const SORT_OPTIONS = ['default', 'price-asc', 'price-desc', 'title-asc', 'title-desc']

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { products, loading, error, reload } = useProducts()

  const search = searchParams.get('search') || ''
  const categoryParam = searchParams.get('category') || 'all'
  const category = categories.some((item) => item.id === categoryParam) ? categoryParam : 'all'
  const sortParam = searchParams.get('sort') || 'default'
  const sort = SORT_OPTIONS.includes(sortParam) ? sortParam : 'default'
  const inStockOnly = searchParams.get('stock') === '1'
  const pageParam = Math.max(1, Number(searchParams.get('page')) || 1)

  const setParam = (key, value, fallback) => {
    const next = new URLSearchParams(searchParams)
    if (value === fallback || value === '') {
      next.delete(key)
    } else {
      next.set(key, String(value))
    }
    if (key !== 'page') next.delete('page')
    setSearchParams(next, { replace: true })
  }

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const filteredProducts = useMemo(
    () => filterProducts(products, { query: search, category, inStockOnly }),
    [products, search, category, inStockOnly],
  )

  const sortedProducts = useMemo(
    () => sortProducts(filteredProducts, sort),
    [filteredProducts, sort],
  )

  const pagination = useMemo(
    () => paginate(sortedProducts, pageParam, PAGE_SIZE),
    [sortedProducts, pageParam],
  )

  const hasActiveFilters = Boolean(
    search.trim() || category !== 'all' || inStockOnly || sort !== 'default',
  )

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <span className="breadcrumbs__current">Каталог</span>
      </nav>

      <section className="section">
        <h1>Каталог товаров</h1>
      </section>

      <section className="catalog-layout">
        <CatalogControls
          search={search}
          category={category}
          sort={sort}
          inStockOnly={inStockOnly}
          onSearchChange={(value) => setParam('search', value, '')}
          onCategoryChange={(value) => setParam('category', value, 'all')}
          onSortChange={(value) => setParam('sort', value, 'default')}
          onInStockChange={(checked) => setParam('stock', checked ? '1' : '0', '0')}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <section className="catalog-products">
          <h2>Список товаров</h2>
          {!loading && !error && (
            <p role="status">
              Найдено товаров: {sortedProducts.length}. Страница {pagination.currentPage} из{' '}
              {pagination.totalPages}
            </p>
          )}

          <ProductList
            products={pagination.items}
            loading={loading}
            error={error}
            onRetry={reload}
            emptyTitle="Ничего не найдено"
            emptyText="Попробуйте изменить запрос или сбросить фильтры."
          >
            {hasActiveFilters && (
              <button type="button" className="button button--secondary" onClick={resetFilters}>
                Сбросить фильтры
              </button>
            )}
          </ProductList>

          {!loading && !error && (
            <Pagination
              page={pagination.currentPage}
              totalPages={pagination.totalPages}
              onChange={(nextPage) => setParam('page', String(nextPage), '1')}
            />
          )}
        </section>
      </section>
    </>
  )
}
