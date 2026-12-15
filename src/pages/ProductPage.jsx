import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { useProduct } from '../hooks/useProduct'
import {
  formatPrice,
  getCategoryTitle,
  resolveAssetUrl,
} from '../utils/productUtils'

export function ProductPage() {
  const { productId } = useParams()
  const { product, loading, error, reload } = useProduct(productId)
  const { addToCart, cartItems } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return undefined
    const timer = setTimeout(() => setAdded(false), 1800)
    return () => clearTimeout(timer)
  }, [added])

  if (loading) {
    return (
      <section className="section product">
        <div className="product__photo">
          <div className="skeleton skeleton-image" />
        </div>
        <div className="product__info">
          <div className="skeleton skeleton-line skeleton-line-medium" />
          <div className="skeleton skeleton-line" />
          <div className="skeleton skeleton-line skeleton-line-short" />
          <div className="skeleton skeleton-button" />
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="section">
        <div className="state-panel state-error" role="alert">
          <h1>Не удалось загрузить товар</h1>
          <p>{error}</p>
          <div className="state-actions">
            <button type="button" className="button button--primary" onClick={reload}>
              Повторить загрузку
            </button>
            <Link to="/catalog" className="button button--secondary">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </section>
    )
  }

  if (!product) {
    return (
      <section className="section">
        <div className="catalog-empty">
          <h1>Товар не найден</h1>
          <p>
            Товар с идентификатором <code>{productId}</code> отсутствует в каталоге.
            Возможно, он был удалён или ссылка указана неверно.
          </p>
          <div className="state-actions">
            <Link to="/catalog" className="button button--primary">
              Перейти в каталог
            </Link>
            <Link to="/" className="button button--secondary">
              На главную
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const favorite = isFavorite(product.id)
  const inCart = cartItems.find((item) => item.id === product.id)

  const handleAdd = () => {
    addToCart(product.id)
    setAdded(true)
  }

  const specs = [
    ['Категория', getCategoryTitle(product.category)],
    ['Наличие', product.isAvailable ? 'В наличии' : 'Нет в наличии'],
    ['Рейтинг', `${product.rating} из 5 (${product.reviews} отзывов)`],
    ['Артикул', product.sku],
  ]

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <Link className="breadcrumbs__link" to="/catalog">
          Каталог
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <section className="section product">
        <div className="product__photo">
          <img
            className="product__image"
            src={resolveAssetUrl(product.image)}
            alt={product.alt || product.title}
          />
        </div>

        <div className="product__info">
          <h1 className="product__title">{product.title}</h1>
          <p>{product.details}</p>
          <p className="product__meta">
            <span aria-hidden="true">★</span> {product.rating} · {product.reviews} отзывов ·
            Артикул: {product.sku}
          </p>

          <div className="product__buy">
            <div>
              <p className="product__price">{formatPrice(product.price)}</p>
              {product.oldPrice && (
                <p className="product__old-price">{formatPrice(product.oldPrice)}</p>
              )}
            </div>
            <button
              type="button"
              className="button button--primary product__button"
              onClick={handleAdd}
              disabled={!product.isAvailable}
            >
              {!product.isAvailable
                ? 'Нет в наличии'
                : added
                  ? 'Добавлено в корзину ✓'
                  : 'В корзину'}
            </button>
          </div>

          <div className="product__actions">
            <Link to={`/order?product=${product.id}`} className="button button--primary">
              {product.isAvailable ? 'Оформить заявку' : 'Узнать о поступлении'}
            </Link>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={favorite}
            >
              {favorite ? '♥ В избранном' : '♡ В избранное'}
            </button>
            <Link to="/catalog" className="button button--secondary">
              ← Назад в каталог
            </Link>
          </div>

          {inCart && (
            <p className="success-message">
              В корзине уже {inCart.quantity} шт. <Link to="/cart">Перейти в корзину</Link>
            </p>
          )}

          <div className="table-wrapper">
            <table className="product__specs">
              <caption className="product__specs-caption">Характеристики</caption>
              <tbody>
                {specs.map(([name, value]) => (
                  <tr key={name}>
                    <th scope="row" className="product__specs-name">
                      {name}
                    </th>
                    <td className="product__specs-value">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
