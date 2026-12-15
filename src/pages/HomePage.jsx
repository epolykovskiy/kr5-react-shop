import { Link } from 'react-router-dom'
import { ProductList } from '../components/ProductList'
import { categories } from '../data/categories'
import { useProducts } from '../hooks/useProducts'
import { resolveAssetUrl } from '../utils/productUtils'

export function HomePage() {
  const { products, loading, error, reload } = useProducts()

  const featured = products.filter((product) => product.isAvailable && product.badge).slice(0, 6)
  const featuredProducts = featured.length > 0 ? featured : products.slice(0, 6)

  return (
    <>
      <section className="hero">
        <picture className="hero__visual" aria-hidden="true">
          <source media="(min-width: 1024px)" srcSet={resolveAssetUrl('images/main.webp')} />
          <img
            src={resolveAssetUrl('images/main-640.webp')}
            srcSet={`${resolveAssetUrl('images/main-320.webp')} 320w, ${resolveAssetUrl('images/main-640.webp')} 640w`}
            sizes="100vw"
            width="780"
            height="420"
            alt=""
            role="presentation"
            fetchPriority="high"
          />
        </picture>
        <h1>Мерч 1С для каждого дня</h1>
        <p>
          Тёплые тапочки, яркие сабо, носки, футболки и аксессуары с любимым логотипом.
          Выбирайте мерч в каталоге, добавляйте в корзину и пробуйте оформить учебную
          заявку.
        </p>
        <Link className="button button--primary" to="/catalog">
          Перейти к товарам
        </Link>
      </section>

      <section className="section" id="advantages">
        <h2>Почему ShopProject</h2>
        <ul className="advantages-list">
          <li>Десять товаров с узнаваемым логотипом 1С;</li>
          <li>Поиск, фильтры и сортировка в каталоге;</li>
          <li>Корзина с промокодами и быстрая учебная заявка;</li>
          <li>Избранное, тёмная тема и адаптивная вёрстка</li>
        </ul>
      </section>

      <section className="section">
        <h2>Категории</h2>
        <div className="category-links">
          {categories.map((category) => (
            <Link
              key={category.id}
              className="button button--secondary"
              to={`/category/${category.id}`}
            >
              {category.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="section" id="popular">
        <h2>Популярные товары</h2>
        <ProductList
          products={featuredProducts}
          loading={loading}
          error={error}
          onRetry={reload}
          skeletonCount={3}
          emptyTitle="Товары скоро появятся"
          emptyText="Каталог пока пуст. Попробуйте обновить страницу позже."
        />
      </section>
    </>
  )
}
