import { useCallback, useEffect, useState } from 'react'
import { getProductById } from '../api/productsApi'

export function useProduct(productId) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadIndex, setReloadIndex] = useState(0)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError('')
    setProduct(null)

    getProductById(productId)
      .then((data) => {
        if (!cancelled) setProduct(data)
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message || 'Не удалось загрузить товар')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [productId, reloadIndex])

  const reload = useCallback(() => {
    setReloadIndex((value) => value + 1)
  }, [])

  return { product, loading, error, reload }
}
