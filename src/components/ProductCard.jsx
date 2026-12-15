import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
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

export function ProductCard({ product }) {
  const { addToCart, cartItems } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [added, setAdded] = useState(false)

  const inCart = cartItems.find((item) => item.id === product.id)
  const favorite = isFavorite(product.id)
  const discountPercent = getDiscountPercent(product)
  const badgeLabel = product.badge ? badgeLabels[product.badge] : ''

  useEffect(() => {
    if (!added) return undefined
    const timer = setTimeout(() => setAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [added])

  const handleAdd = () => {
    addToCart(product.id)
    setAdded(true)
  }

  return (
    <article className="product-card">
      <div className="product-card-media">
        <Link
          to={`/catalog/${product.id}`}
          className="product-card-image-link"
          aria-label={`Открыть товар ${product.title}`}
        >
          <img
            src={resolveAssetUrl(product.image)}
            alt={product.alt || product.title}
            loading="lazy"
          />
        </Link>

        <div className="product-badges">
          {product.badge && (
            <span className={`badge badge-${product.badge}`}>
              {badgeLabel}
              {product.badge === 'discount' && discountPercent > 0 ? ` −${discountPercent}%` : ''}
            </span>
          )}
        </div>

        <button
          type="button"
          className={favorite ? 'favorite-button is-active' : 'favorite-button'}
          onClick={() => toggleFavorite(product.id)}
          aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={favorite}
        >
          <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
        </button>
      </div>

      <div className="product-card-body">
        <span className="product-category">{getCategoryTitle(product.category)}</span>
        <h3 className="product-title">
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="product-description">{product.description}</p>

        <div className="product-rating" aria-label={`Рейтинг ${product.rating} из 5`}>
          <span aria-hidden="true">★</span> {product.rating}
          <span className="product-reviews">({product.reviews} отзывов)</span>
        </div>

        <div className="product-price-row">
          <div className="product-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </div>
          <span className={product.isAvailable ? 'stock-status in-stock' : 'stock-status out-of-stock'}>
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </span>
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className="button button-primary button-small"
            onClick={handleAdd}
            disabled={!product.isAvailable}
          >
            {!product.isAvailable ? 'Нет в наличии' : added ? 'Добавлено ✓' : 'В корзину'}
          </button>
          <Link to={`/catalog/${product.id}`} className="button button-ghost button-small">
            Подробнее
          </Link>
        </div>

        {inCart && <p className="in-cart-note">В корзине: {inCart.quantity} шт.</p>}
      </div>
    </article>
  )
}
