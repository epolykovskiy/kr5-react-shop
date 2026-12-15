import { useCallback, useEffect, useState } from 'react'
import { getProducts } from '../api/productsApi'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadIndex, setReloadIndex] = useState(0)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError('')

    getProducts()
      .then((data) => {
        if (!cancelled) setProducts(data)
      })
      .catch((requestError) => {
        if (!cancelled) setError(requestError.message || 'Не удалось загрузить товары')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [reloadIndex])

  const reload = useCallback(() => {
    setReloadIndex((value) => value + 1)
  }, [])

  return { products, loading, error, reload }
}
