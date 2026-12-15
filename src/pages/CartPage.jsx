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

  const pageHeader = (
    <div className="page-header">
      <div>
        <span className="eyebrow">Корзина</span>
        <h1>Ваша корзина</h1>
        <p>Проверьте состав заказа, измените количество товаров и примените промокод.</p>
      </div>
      <Link to="/catalog" className="button button-ghost">
        Продолжить покупки →
      </Link>
    </div>
  )

  if (!cartItems.length) {
    return (
      <div className="container page">
        {pageHeader}
        <div className="state-panel">
          <span className="state-code" aria-hidden="true">
            🛒
          </span>
          <h2>Корзина пуста</h2>
          <p>
            Добавьте товары из каталога — здесь появится их список, количество и итоговая
            сумма со скидкой по промокоду.
          </p>
          <div className="state-actions">
            <Link to="/catalog" className="button button-primary">
              Перейти в каталог
            </Link>
            <Link to="/favorites" className="button button-ghost">
              Открыть избранное
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="container page">
        {pageHeader}
        <div className="state-panel" aria-busy="true">
          <h2>Загружаем корзину…</h2>
          <p>Получаем актуальные цены и наличие товаров.</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container page">
        {pageHeader}
        <div className="state-panel state-error" role="alert">
          <h3>Не удалось загрузить товары корзины</h3>
          <p>{error}</p>
          <button type="button" className="button button-primary" onClick={reload}>
            Повторить загрузку
          </button>
        </div>
      </div>
    )
  }

  if (!totals.lines.length) {
    return (
      <div className="container page">
        {pageHeader}
        <div className="state-panel">
          <h2>Товары из корзины больше не доступны</h2>
          <p>Очистите корзину и добавьте актуальные товары из каталога.</p>
          <div className="state-actions">
            <button type="button" className="button button-primary" onClick={clearCart}>
              Очистить корзину
            </button>
            <Link to="/catalog" className="button button-ghost">
              В каталог
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      {pageHeader}

      <div className="cart-layout">
        <section className="cart-list" aria-label="Товары в корзине">
          {totals.lines.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() => changeQuantity(item.id, 1)}
              onDecrease={() => changeQuantity(item.id, -1)}
              onRemove={() => removeFromCart(item.id)}
            />
          ))}
        </section>

        <aside className="cart-summary" aria-label="Итоги заказа">
          <h2>Ваш заказ</h2>
          <div className="summary-row">
            <span>Товаров</span>
            <strong>{totals.itemCount} шт.</strong>
          </div>
          <div className="summary-row">
            <span>Стоимость товаров</span>
            <strong>{formatPrice(totals.subtotal)}</strong>
          </div>
          {totals.discount > 0 && (
            <div className="summary-row summary-discount">
              <span>Скидка {totals.discountPercent}%</span>
              <strong>−{formatPrice(totals.discount)}</strong>
            </div>
          )}
          <div className="summary-total">
            <span>Итого</span>
            <strong>{formatPrice(totals.total)}</strong>
          </div>

          <div className="promo-box">
            <h3>Промокод</h3>
            {promoCode ? (
              <div className="promo-applied">
                <span>
                  {promoCode} · скидка {totals.discountPercent}%
                </span>
                <button type="button" onClick={handleRemovePromo}>
                  Убрать
                </button>
              </div>
            ) : (
              <form className="promo-form" onSubmit={handlePromoSubmit} noValidate>
                <label className="visually-hidden" htmlFor="promo-code">
                  Промокод
                </label>
                <input
                  id="promo-code"
                  type="text"
                  value={promoInput}
                  onChange={(event) => setPromoInput(event.target.value)}
                  placeholder="Например, MERCH10"
                  autoComplete="off"
                />
                <button type="submit" className="button button-primary button-small">
                  Применить
                </button>
              </form>
            )}
            {promoMessage.text && !promoCode && (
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
            <p className="promo-hint">
              Доступны промокоды MERCH10 (−10%) и MERCH20 (−20%).
            </p>
          </div>

          <div className="cart-summary-actions">
            <Link to="/order" className="button button-primary">
              Оформить заявку
            </Link>
            <button type="button" className="button button-ghost" onClick={clearCart}>
              Очистить корзину
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
