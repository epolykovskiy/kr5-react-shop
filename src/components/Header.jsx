import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { useTheme } from '../context/ThemeContext'

function navLinkClass({ isActive }) {
  return isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { cartCount } = useCart()
  const { favoriteCount } = useFavorites()
  const { theme, toggleTheme } = useTheme()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__logo" to="/" onClick={closeMenu}>
          ShopProject
        </Link>
        <button
          className="button button--secondary site-header__theme"
          type="button"
          onClick={toggleTheme}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
        </button>
        <button
          className="button button--secondary menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? 'Закрыть меню' : 'Меню'}
        </button>
        <nav
          id="main-navigation"
          className={menuOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label="Основная навигация"
        >
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <NavLink to="/" end className={navLinkClass} onClick={closeMenu}>
                Главная
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink to="/catalog" className={navLinkClass} onClick={closeMenu}>
                Каталог
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink to="/favorites" className={navLinkClass} onClick={closeMenu}>
                Избранное
                {favoriteCount > 0 && <span className="cart-badge">{favoriteCount}</span>}
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink to="/cart" className={navLinkClass} onClick={closeMenu}>
                Корзина
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink to="/order" className={navLinkClass} onClick={closeMenu}>
                Сделать заказ
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
