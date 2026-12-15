import { Link } from 'react-router-dom'
import { ProductList } from '../components/ProductList'
import { useFavorites } from '../context/FavoritesContext'
import { useProducts } from '../hooks/useProducts'

export function FavoritesPage() {
  const { favorites, favoriteCount, clearFavorites } = useFavorites()
  const { products, loading, error, reload } = useProducts()

  const favoriteProducts = products.filter((product) => favorites.includes(product.id))
  const emptyTitle =
    favoriteCount > 0 ? 'Отмеченные товары не найдены' : 'В избранном пока ничего нет'

  return (
    <div className="container page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Избранное</span>
          <h1>Избранные товары</h1>
          <p>
            Товары, которые вы отметили сердечком. Список сохраняется в браузере и
            доступен после перезагрузки страницы.
          </p>
        </div>
        {favoriteCount > 0 && (
          <button type="button" className="button button-ghost" onClick={clearFavorites}>
            Очистить избранное
          </button>
        )}
      </div>

      <ProductList
        products={favoriteProducts}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyTitle={emptyTitle}
        emptyText="Нажимайте на сердечко в карточке товара или на странице товара, чтобы добавлять товары в избранное."
      >
        <Link to="/catalog" className="button button-primary">
          Перейти в каталог
        </Link>
      </ProductList>
    </div>
  )
}
