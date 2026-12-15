import { Link } from 'react-router-dom'
import { ProductList } from '../components/ProductList'
import { categories } from '../data/categories'
import { useProducts } from '../hooks/useProducts'
import { resolveAssetUrl } from '../utils/productUtils'

export function HomePage() {
  const { products, loading, error, reload } = useProducts()

  const featured = products.filter((product) => product.badge).slice(0, 4)
  const featuredProducts = featured.length > 0 ? featured : products.slice(0, 4)

  return (
    <div className="home-page">
      <div className="container">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">Фирменный мерч 1С</span>
            <h1>Уютные вещи и аксессуары с логотипом 1С</h1>
            <p className="hero-text">
              Учебный интернет-магазин: выбирайте товары по категориям, добавляйте
              в избранное и корзину, применяйте промокоды и оформляйте заявку.
            </p>
            <div className="hero-actions">
              <Link to="/catalog" className="button button-primary">
                Перейти в каталог
              </Link>
              <Link to="/order" className="button button-ghost">
                Оформить заявку
              </Link>
            </div>
            <div className="hero-promo">
              <span>Промокоды:</span>
              <code>MERCH10</code>
              <code>MERCH20</code>
            </div>
          </div>
          <div className="hero-media">
            <img src={resolveAssetUrl('images/main.webp')} alt="Фирменный мерч 1С" />
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Категории</span>
              <h2 className="section-title">Выберите категорию товаров</h2>
            </div>
            <Link to="/catalog" className="section-link">
              Весь каталог →
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="category-card"
              >
                <span className="category-icon" aria-hidden="true">
                  {category.icon}
                </span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span className="category-link">Смотреть товары →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">Подборка</span>
              <h2 className="section-title">Популярные товары</h2>
            </div>
            <Link to="/catalog" className="section-link">
              Открыть каталог →
            </Link>
          </div>
          <ProductList
            products={featuredProducts}
            loading={loading}
            error={error}
            onRetry={reload}
            skeletonCount={4}
            emptyTitle="Товары скоро появятся"
            emptyText="Каталог пока пуст. Попробуйте обновить страницу позже."
          />
        </section>

        <section className="section">
          <div className="promo-banner">
            <div>
              <span className="eyebrow">Выгодная покупка</span>
              <h2>Скидка 10% или 20% на весь заказ</h2>
              <p>
                Добавьте товары в корзину и примените промокод <code>MERCH10</code>{' '}
                или <code>MERCH20</code>. Скидка пересчитается автоматически.
              </p>
            </div>
            <div className="promo-banner-actions">
              <Link to="/catalog" className="button button-primary">
                Собрать заказ
              </Link>
              <Link to="/cart" className="button button-ghost">
                Открыть корзину
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
