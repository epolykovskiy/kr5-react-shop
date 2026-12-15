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
      <div className="product-grid" aria-busy="true" aria-label="Загрузка товаров">
        {Array.from({ length: skeletonCount }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="state-panel state-error" role="alert">
        <h3>Не удалось загрузить товары</h3>
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="button button-primary" onClick={onRetry}>
            Повторить загрузку
          </button>
        )}
      </div>
    )
  }

  if (!products.length) {
    return (
      <div className="state-panel">
        <h3>{emptyTitle}</h3>
        <p>{emptyText}</p>
        {children}
      </div>
    )
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
