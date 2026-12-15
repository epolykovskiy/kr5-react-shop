import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { formatPrice, resolveAssetUrl } from '../utils/productUtils'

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

  useEffect(() => {
    if (!added) return undefined
    const timer = setTimeout(() => setAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [added])

  const handleAdd = () => {
    addToCart(product.id)
    setAdded(true)
  }

  const cardClass = product.oldPrice ? 'product-card product-card--discount' : 'product-card'

  return (
    <article className={cardClass}>
      <Link
        to={`/catalog/${product.id}`}
        className="product-card__image-link"
        aria-label={`Открыть товар ${product.title}`}
      >
        <img
          className="product-card__image"
          src={resolveAssetUrl(product.image)}
          alt={product.alt || product.title}
          loading="lazy"
        />
      </Link>

      {product.badge && (
        <span className={`product-card__badge product-card__badge--${product.badge}`}>
          {badgeLabels[product.badge]}
        </span>
      )}

      <button
        type="button"
        className={favorite ? 'product-card__favorite is-active' : 'product-card__favorite'}
        onClick={() => toggleFavorite(product.id)}
        aria-label={favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        aria-pressed={favorite}
      >
        <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
      </button>

      <h3 className="product-card__title">
        <Link to={`/catalog/${product.id}`}>{product.title}</Link>
      </h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__rating">
        <span aria-hidden="true">★</span> {product.rating} · {product.reviews} отзывов
      </p>

      {product.oldPrice && (
        <p className="product-card__old-price">{formatPrice(product.oldPrice)}</p>
      )}
      <p className="product-card__price">Цена: {formatPrice(product.price)}</p>
      <p
        className={
          product.isAvailable
            ? 'product-card__availability'
            : 'product-card__availability product-card__availability--out'
        }
      >
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>

      <div className="product-card__actions">
        <button
          type="button"
          className="button button--primary product-card__add"
          onClick={handleAdd}
          disabled={!product.isAvailable}
        >
          {!product.isAvailable ? 'Нет в наличии' : added ? 'Добавлено ✓' : 'В корзину'}
        </button>
        <Link to={`/catalog/${product.id}`} className="button button--secondary">
          Подробнее
        </Link>
      </div>

      {inCart && <p className="product-card__in-cart">В корзине: {inCart.quantity} шт.</p>}
    </article>
  )
}
