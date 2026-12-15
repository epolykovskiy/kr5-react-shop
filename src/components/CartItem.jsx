import { Link } from 'react-router-dom'
import { formatPrice, getCategoryTitle, resolveAssetUrl } from '../utils/productUtils'

export function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <li className="cart-item">
      <Link to={`/catalog/${item.id}`} aria-label={`Открыть товар ${item.title}`}>
        <img
          className="cart-item__image"
          src={resolveAssetUrl(item.image)}
          alt={item.alt || item.title}
        />
      </Link>

      <div className="cart-item__info">
        <h3 className="cart-item__title">
          <Link to={`/catalog/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="cart-item__line-price">
          {formatPrice(item.price)} × {item.quantity} = {formatPrice(item.lineTotal)}
        </p>
        <p className="cart-item__line-price">
          {getCategoryTitle(item.category)} · {item.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>
      </div>

      <div className="cart-item__quantity">
        <button
          type="button"
          className="button button--secondary"
          onClick={onDecrease}
          disabled={item.quantity <= 1}
          aria-label={`Уменьшить количество: ${item.title}`}
        >
          −
        </button>
        <span className="cart-item__quantity-value">{item.quantity}</span>
        <button
          type="button"
          className="button button--secondary"
          onClick={onIncrease}
          disabled={item.quantity >= 99}
          aria-label={`Увеличить количество: ${item.title}`}
        >
          +
        </button>
        <button
          type="button"
          className="button button--secondary"
          onClick={onRemove}
        >
          Удалить
        </button>
      </div>
    </li>
  )
}
