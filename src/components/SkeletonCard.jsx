export function SkeletonCard() {
  return (
    <article className="product-card" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="skeleton skeleton-line skeleton-line-short" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line skeleton-line-medium" />
      <div className="skeleton skeleton-line skeleton-line-short" />
      <div className="skeleton skeleton-button" />
    </article>
  )
}
