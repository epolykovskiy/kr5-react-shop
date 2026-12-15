import { Link, useLocation } from 'react-router-dom'

export function NotFoundPage() {
  const location = useLocation()

  return (
    <section className="section">
      <div className="catalog-empty">
        <h1>Страница не найдена</h1>
        <p>
          Маршрут <code>{location.pathname}</code> не существует. Возможно, ссылка
          устарела или в адресе допущена опечатка.
        </p>
        <div className="state-actions">
          <Link to="/" className="button button--primary">
            На главную
          </Link>
          <Link to="/catalog" className="button button--secondary">
            В каталог
          </Link>
        </div>
      </div>
    </section>
  )
}
