import { ProductCard } from './ProductCard'
import { SkeletonCard } from './SkeletonCard'

export function ProductList({
  products,
  loading = false,
  error = '',
  onRetry,
  emptyTitle = 'Товары не найдены',
  emptyText = 'Попробуйте изменить условия поиска или сбросить фильтры.',
  skeletonCount = 6,
  children,
}) {
  if (loading) {
    return (
      <div className="products-grid" aria-busy="true" aria-label="Загрузка товаров">
        {Array.from({ length: skeletonCount }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="state-panel state-error" role="alert">
        <p>Не удалось загрузить товары: {error}</p>
        {onRetry && (
          <button type="button" className="button button--secondary" onClick={onRetry}>
            Повторить загрузку
          </button>
        )}
      </div>
    )
  }

  if (!products.length) {
    return (
      <div className="catalog-empty">
        <p>{emptyTitle}.</p>
        <p>{emptyText}</p>
        {children}
      </div>
    )
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
