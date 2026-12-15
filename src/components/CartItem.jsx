import { Link } from 'react-router-dom'
import { formatPrice, getCategoryTitle, resolveAssetUrl } from '../utils/productUtils'

export function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <article className="cart-item">
      <Link
        to={`/catalog/${item.id}`}
        className="cart-item-image"
        aria-label={`Открыть товар ${item.title}`}
      >
        <img src={resolveAssetUrl(item.image)} alt={item.alt || item.title} loading="lazy" />
      </Link>

      <div className="cart-item-info">
        <span className="product-category">{getCategoryTitle(item.category)}</span>
        <h3 className="cart-item-title">
          <Link to={`/catalog/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="cart-item-meta">
          {formatPrice(item.price)} за шт. · {item.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>
        <div className="cart-item-controls">
          <div className="quantity-control">
            <button
              type="button"
              className="quantity-button"
              onClick={onDecrease}
              disabled={item.quantity <= 1}
              aria-label={`Уменьшить количество ${item.title}`}
            >
              −
            </button>
            <span className="quantity-value" aria-label={`Количество: ${item.quantity}`}>
              {item.quantity}
            </span>
            <button
              type="button"
              className="quantity-button"
              onClick={onIncrease}
              disabled={item.quantity >= 99}
              aria-label={`Увеличить количество ${item.title}`}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="button button-danger button-small"
            onClick={onRemove}
          >
            Удалить
          </button>
        </div>
      </div>

      <div className="cart-item-price">
        <strong>{formatPrice(item.lineTotal)}</strong>
        {item.quantity > 1 && (
          <small>
            {item.quantity} × {formatPrice(item.price)}
          </small>
        )}
      </div>
    </article>
  )
}
