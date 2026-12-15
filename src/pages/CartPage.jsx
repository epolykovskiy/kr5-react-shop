import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartItem } from '../components/CartItem'
import { useCart } from '../context/CartContext'
import { useProducts } from '../hooks/useProducts'
import { calculateCartTotals } from '../utils/cartUtils'
import { formatPrice } from '../utils/productUtils'

export function CartPage() {
  const { products, loading, error, reload } = useProducts()
  const {
    cartItems,
    promoCode,
    promoMessage,
    changeQuantity,
    removeFromCart,
    clearCart,
    applyPromo,
    removePromo,
  } = useCart()
  const [promoInput, setPromoInput] = useState('')

  const totals = useMemo(
    () => calculateCartTotals(cartItems, products, promoCode),
    [cartItems, products, promoCode],
  )

  const handlePromoSubmit = (event) => {
    event.preventDefault()
    const result = applyPromo(promoInput)
    if (result.type === 'success') setPromoInput('')
  }

  const handleRemovePromo = () => {
    removePromo()
    setPromoInput('')
  }

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <span className="breadcrumbs__current">Корзина</span>
      </nav>

      <section className="section">
        <h1>Корзина</h1>

        {!cartItems.length && (
          <div className="catalog-empty">
            <p>
              Корзина пуста. Перейдите в <Link to="/catalog">каталог</Link> и добавьте
              товары.
            </p>
            <Link to="/catalog" className="button button--secondary">
              Перейти в каталог
            </Link>
          </div>
        )}

        {cartItems.length > 0 && loading && (
          <p className="catalog-empty" aria-busy="true">
            Загружаем корзину…
          </p>
        )}

        {cartItems.length > 0 && !loading && error && (
          <div className="state-panel state-error" role="alert">
            <p>Не удалось загрузить товары корзины: {error}</p>
            <button type="button" className="button button--secondary" onClick={reload}>
              Повторить загрузку
            </button>
          </div>
        )}

        {cartItems.length > 0 && !loading && !error && !totals.lines.length && (
          <div className="catalog-empty">
            <p>Товары из корзины больше не доступны.</p>
            <button type="button" className="button button--secondary" onClick={clearCart}>
              Очистить корзину
            </button>
          </div>
        )}

        {cartItems.length > 0 && !loading && !error && totals.lines.length > 0 && (
          <>
            <ul className="cart-list">
              {totals.lines.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={() => changeQuantity(item.id, 1)}
                  onDecrease={() => changeQuantity(item.id, -1)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
            </ul>

            <div className="cart-summary">
              <div className="cart-summary__row">
                <span>Товаров</span>
                <span>{totals.itemCount} шт.</span>
              </div>
              <div className="cart-summary__row">
                <span>Сумма товаров</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>
                  Скидка по промокоду
                  {totals.discountPercent > 0 ? ` (${totals.discountPercent}%)` : ''}
                </span>
                <span>−{formatPrice(totals.discount)}</span>
              </div>
              <div className="cart-summary__row cart-summary__total">
                <span>Итого</span>
                <span>{formatPrice(totals.total)}</span>
              </div>

              {promoCode ? (
                <div className="cart-promo cart-promo-applied">
                  <p className="promo-message is-success" role="status">
                    Промокод {promoCode} применён: скидка {totals.discountPercent}%.
                  </p>
                  <button
                    type="button"
                    className="button button--secondary"
                    onClick={handleRemovePromo}
                  >
                    Убрать
                  </button>
                </div>
              ) : (
                <form className="cart-promo" onSubmit={handlePromoSubmit} noValidate>
                  <label className="visually-hidden" htmlFor="promo-code">
                    Промокод
                  </label>
                  <input
                    id="promo-code"
                    className="order-form__input"
                    type="text"
                    value={promoInput}
                    onChange={(event) => setPromoInput(event.target.value)}
                    placeholder="Промокод (MERCH10, MERCH20)"
                    autoComplete="off"
                  />
                  <button type="submit" className="button button--secondary">
                    Применить
                  </button>
                  {promoMessage.text && (
                    <p
                      className={
                        promoMessage.type === 'error'
                          ? 'promo-message is-error'
                          : 'promo-message is-success'
                      }
                      role="status"
                    >
                      {promoMessage.text}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="cart-actions">
              <Link to="/order" className="button button--primary">
                Оформить заявку
              </Link>
              <Link to="/catalog" className="button button--secondary">
                Продолжить покупки
              </Link>
              <button type="button" className="button button--secondary" onClick={clearCart}>
                Очистить корзину
              </button>
            </div>
          </>
        )}
      </section>
    </>
  )
}
