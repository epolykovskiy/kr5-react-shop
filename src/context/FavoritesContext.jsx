import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { storageKeys } from '../data/storageKeys'
import { readStorage, writeStorage } from '../utils/storage'

const FavoritesContext = createContext(null)

function normalizeFavorites(raw) {
  if (!Array.isArray(raw)) return []
  const ids = raw.map(Number).filter((id) => Number.isInteger(id) && id > 0)
  return Array.from(new Set(ids))
}

function readInitialFavorites() {
  return normalizeFavorites(readStorage(storageKeys.favorites, []))
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readInitialFavorites)

  useEffect(() => {
    writeStorage(storageKeys.favorites, favorites)
  }, [favorites])

  const toggleFavorite = useCallback((productId) => {
    const id = Number(productId)
    if (!Number.isInteger(id) || id <= 0) return
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }, [])

  const removeFavorite = useCallback((productId) => {
    const id = Number(productId)
    setFavorites((current) => current.filter((item) => item !== id))
  }, [])

  const clearFavorites = useCallback(() => {
    setFavorites([])
  }, [])

  const isFavorite = useCallback(
    (productId) => favorites.includes(Number(productId)),
    [favorites],
  )

  const value = useMemo(
    () => ({
      favorites,
      favoriteCount: favorites.length,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
      isFavorite,
    }),
    [favorites, toggleFavorite, removeFavorite, clearFavorites, isFavorite],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites должен использоваться внутри FavoritesProvider')
  return context
}
