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
    <section className="catalog-controls" aria-label="Поиск, фильтрация и сортировка товаров">
      <div className="control control-search">
        <label htmlFor="catalog-search">Поиск по названию</label>
        <input
          id="catalog-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Например, тапочки или носки"
        />
      </div>

      <div className="control">
        <label htmlFor="catalog-category">Категория</label>
        <select
          id="catalog-category"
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
      </div>

      <div className="control">
        <label htmlFor="catalog-sort">Сортировка</label>
        <select
          id="catalog-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">Название А–Я</option>
          <option value="title-desc">Название Я–А</option>
        </select>
      </div>

      <div className="control control-checkbox">
        <label className="checkbox-label" htmlFor="catalog-stock">
          <input
            id="catalog-stock"
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) => onInStockChange(event.target.checked)}
          />
          <span>Только в наличии</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button type="button" className="button button-ghost control-reset" onClick={onReset}>
          Сбросить фильтры
        </button>
      )}
    </section>
  )
}
