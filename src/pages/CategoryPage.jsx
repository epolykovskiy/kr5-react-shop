import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductList } from '../components/ProductList'
import { categories } from '../data/categories'
import { useProducts } from '../hooks/useProducts'

export function CategoryPage() {
  const { categoryId } = useParams()
  const { products, loading, error, reload } = useProducts()
  const category = categories.find((item) => item.id === categoryId)

  const categoryProducts = useMemo(
    () => products.filter((product) => product.category === categoryId),
    [products, categoryId],
  )

  if (!category) {
    return (
      <section className="section">
        <div className="state-panel">
          <h1>Категория не найдена</h1>
          <p>Проверьте адрес страницы или вернитесь в общий каталог товаров.</p>
          <div className="state-actions">
            <Link to="/catalog" className="button button--primary">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">
          Главная
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <Link className="breadcrumbs__link" to="/catalog">
          Каталог
        </Link>
        <span className="breadcrumbs__separator"> / </span>
        <span className="breadcrumbs__current">{category.title}</span>
      </nav>

      <section className="section">
        <h1>{category.title}</h1>
        <p>{category.description}</p>
        <Link
          to={`/catalog?category=${category.id}`}
          className="button button--secondary"
        >
          Открыть в каталоге с фильтрами
        </Link>
      </section>

      <section className="section">
        <ProductList
          products={categoryProducts}
          loading={loading}
          error={error}
          onRetry={reload}
          emptyTitle="В категории пока нет товаров"
          emptyText="Загляните позже или посмотрите другие категории."
        >
          <Link to="/catalog" className="button button--primary">
            Весь каталог
          </Link>
        </ProductList>
      </section>
    </>
  )
}
