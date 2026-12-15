import { Link } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="logo footer-logo">
            <span className="logo-badge">1С</span>
            <span className="logo-text">
              Мерч 1С
              <small>фирменный магазин</small>
            </span>
          </Link>
          <p>Учебный SPA-магазин мерча 1С, разработанный в рамках дисциплины «Фронтенд и бэкенд разработка».</p>
        </div>
        <div className="footer-links">
          <div>
            <h3>Разделы</h3>
            <Link to="/catalog">Каталог</Link>
            <Link to="/favorites">Избранное</Link>
            <Link to="/cart">Корзина</Link>
            <Link to="/order">Заявка</Link>
          </div>
          <div>
            <h3>О проекте</h3>
            <p>КР №5 · React + Vite</p>
            <p>Данные загружаются из локального API-слоя.</p>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {CURRENT_YEAR} Мерч 1С</span>
        <span>Учебный проект</span>
      </div>
    </footer>
  )
}
