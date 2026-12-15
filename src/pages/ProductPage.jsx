import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { useProduct } from '../hooks/useProduct'
import {
  formatPrice,
  getCategoryTitle,
  getDiscountPercent,
  resolveAssetUrl,
} from '../utils/productUtils'

const badgeLabels = {
  hit: 'Хит',
  new: 'Новинка',
  discount: 'Скидка',
}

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
      <div className="container page product-page">
        <div className="breadcrumbs">
          <Link to="/">Главная</Link>
          <span>/</span>
          <Link to="/catalog">Каталог</Link>
        </div>
        <div className="product-detail" aria-busy="true" aria-label="Загрузка товара">
          <div className="skeleton product-detail-skeleton-media" />
          <div className="product-detail-info">
            <div className="skeleton skeleton-line skeleton-line-short" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line-medium" />
            <div className="skeleton skeleton-line skeleton-line-short" />
            <div className="skeleton skeleton-button" />
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container page product-page">
        <div className="state-panel state-error" role="alert">
          <h3>Не удалось загрузить товар</h3>
          <p>{error}</p>
          <div className="state-actions">
            <button type="button" className="button button-primary" onClick={reload}>
              Повторить загрузку
            </button>
            <Link to="/catalog" className="button button-ghost">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container page product-page">
        <div className="state-panel">
          <span className="state-code">404</span>
          <h1>Товар не найден</h1>
          <p>
            Товар с идентификатором <code>{productId}</code> отсутствует в каталоге.
            Возможно, он был удалён или ссылка указана неверно.
          </p>
          <div className="state-actions">
            <Link to="/catalog" className="button button-primary">
              Перейти в каталог
            </Link>
            <Link to="/" className="button button-ghost">
              На главную
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const favorite = isFavorite(product.id)
  const inCart = cartItems.find((item) => item.id === product.id)
  const discountPercent = getDiscountPercent(product)

  const handleAdd = () => {
    addToCart(product.id)
    setAdded(true)
  }

  return (
    <div className="container page product-page">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <Link to="/catalog">Каталог</Link>
        <span>/</span>
        <Link to={`/catalog?category=${product.category}`}>
          {getCategoryTitle(product.category)}
        </Link>
        <span>/</span>
        <span>{product.title}</span>
      </div>

      <div className="product-detail">
        <div className="product-detail-media">
          <img src={resolveAssetUrl(product.image)} alt={product.alt || product.title} />
          <div className="product-badges">
            {product.badge && (
              <span className={`badge badge-${product.badge}`}>
                {badgeLabels[product.badge]}
                {product.badge === 'discount' && discountPercent > 0
                  ? ` −${discountPercent}%`
                  : ''}
              </span>
            )}
          </div>
        </div>

        <div className="product-detail-info">
          <div className="product-detail-top">
            <div>
              <span className="product-category">{getCategoryTitle(product.category)}</span>
              <h1 className="product-detail-title">{product.title}</h1>
            </div>
            <button
              type="button"
              className={
                favorite
                  ? 'favorite-button product-favorite-inline is-active'
                  : 'favorite-button product-favorite-inline'
              }
              onClick={() => toggleFavorite(product.id)}
              aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
              aria-pressed={favorite}
            >
              <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
            </button>
          </div>

          <div className="product-detail-meta">
            <span>
              <span aria-hidden="true">★</span> {product.rating} · {product.reviews} отзывов
            </span>
            <span>Артикул: {product.sku}</span>
            <span
              className={
                product.isAvailable ? 'stock-status in-stock' : 'stock-status out-of-stock'
              }
            >
              {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </span>
          </div>

          <div className="product-detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </div>

          <p className="product-detail-description">{product.details}</p>

          <div className="product-specs">
            <div className="spec-row">
              <span>Категория</span>
              <span>{getCategoryTitle(product.category)}</span>
            </div>
            <div className="spec-row">
              <span>Рейтинг</span>
              <span>
                {product.rating} из 5 ({product.reviews} отзывов)
              </span>
            </div>
            <div className="spec-row">
              <span>Наличие</span>
              <span>{product.isAvailable ? 'В наличии' : 'Временно отсутствует'}</span>
            </div>
            <div className="spec-row">
              <span>Артикул</span>
              <span>{product.sku}</span>
            </div>
          </div>

          <div className="product-detail-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={handleAdd}
              disabled={!product.isAvailable}
            >
              {!product.isAvailable
                ? 'Нет в наличии'
                : added
                  ? 'Добавлено в корзину ✓'
                  : 'Добавить в корзину'}
            </button>
            <Link
              to={`/order?product=${product.id}`}
              className="button button-ghost"
            >
              {product.isAvailable ? 'Оформить заявку' : 'Узнать о поступлении'}
            </Link>
            <Link to="/catalog" className="button button-ghost">
              ← Назад в каталог
            </Link>
          </div>

          {inCart && (
            <p className="detail-note">
              В корзине уже {inCart.quantity} шт. <Link to="/cart">Перейти в корзину</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
