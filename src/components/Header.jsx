import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { useTheme } from '../context/ThemeContext'

function navLinkClass({ isActive }) {
  return isActive ? 'nav-link is-active' : 'nav-link'
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount } = useCart()
  const { favoriteCount } = useFavorites()
  const { theme, toggleTheme } = useTheme()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label="Мерч 1С — на главную" onClick={closeMenu}>
          <span className="logo-badge">1С</span>
          <span className="logo-text">
            Мерч 1С
            <small>фирменный магазин</small>
          </span>
        </Link>

        <nav
          id="main-nav"
          className={menuOpen ? 'main-nav is-open' : 'main-nav'}
          aria-label="Основная навигация"
        >
          <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
            Главная
          </NavLink>
          <NavLink to="/catalog" className={navLinkClass} onClick={closeMenu}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={navLinkClass} onClick={closeMenu}>
            Избранное
            {favoriteCount > 0 && <span className="nav-badge">{favoriteCount}</span>}
          </NavLink>
          <NavLink to="/order" className={navLinkClass} onClick={closeMenu}>
            Заявка
          </NavLink>
          <NavLink to="/cart" className={navLinkClass} onClick={closeMenu}>
            Корзина
            {cartCount > 0 && (
              <span className="nav-badge nav-badge-accent">{cartCount}</span>
            )}
          </NavLink>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
            <span className="visually-hidden">Меню</span>
          </button>
        </div>
      </div>
    </header>
  )
}
