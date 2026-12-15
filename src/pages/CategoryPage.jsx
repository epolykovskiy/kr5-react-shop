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
      <div className="container page">
        <div className="state-panel">
          <span className="state-code">404</span>
          <h3>Категория не найдена</h3>
          <p>Проверьте адрес страницы или вернитесь в общий каталог товаров.</p>
          <Link to="/catalog" className="button button-primary">
            Перейти в каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container page">
      <div className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <Link to="/catalog">Каталог</Link>
        <span>/</span>
        <span>{category.title}</span>
      </div>

      <div className="page-header">
        <div>
          <span className="eyebrow">
            <span aria-hidden="true">{category.icon}</span> Категория
          </span>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </div>
        <Link
          to={`/catalog?category=${category.id}`}
          className="button button-ghost"
        >
          Открыть в каталоге с фильтрами
        </Link>
      </div>

      <ProductList
        products={categoryProducts}
        loading={loading}
        error={error}
        onRetry={reload}
        emptyTitle="В категории пока нет товаров"
        emptyText="Загляните позже или посмотрите другие категории."
      >
        <Link to="/catalog" className="button button-primary">
          Весь каталог
        </Link>
      </ProductList>
    </div>
  )
}
