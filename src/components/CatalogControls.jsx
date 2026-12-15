import { categories } from '../data/categories'

export function CatalogControls({
  search,
  category,
  sort,
  inStockOnly,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onInStockChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <aside className="catalog-filters">
      <details className="filters-disclosure" open>
        <summary>Фильтры каталога</summary>

        <form className="filters-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="catalog-search">Поиск по названию</label>
          <input
            id="catalog-search"
            name="search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Например, тапочки"
          />

          <label htmlFor="catalog-category">Категория</label>
          <select
            id="catalog-category"
            name="category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="all">Все категории</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          <label htmlFor="catalog-sort">Сортировка</label>
          <select
            id="catalog-sort"
            name="sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="title-asc">Название: А–Я</option>
            <option value="title-desc">Название: Я–А</option>
          </select>

          <label className="filters-checkbox" htmlFor="catalog-stock">
            <input
              id="catalog-stock"
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => onInStockChange(event.target.checked)}
            />
            <span>Только в наличии</span>
          </label>

          <button
            className="button button--secondary"
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters}
          >
            Сбросить
          </button>
        </form>
      </details>
    </aside>
  )
}
