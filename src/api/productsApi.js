const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`
const REQUEST_DELAY = 300

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getProducts() {
  await wait(REQUEST_DELAY)
  const response = await fetch(PRODUCTS_URL)
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары (код ${response.status})`)
  }
  const data = await response.json()
  if (!Array.isArray(data)) {
    throw new Error('Некорректный формат данных товаров')
  }
  return data
}

export async function getProductById(productId) {
  const products = await getProducts()
  const normalizedId = String(productId)
  return products.find((product) => String(product.id) === normalizedId) || null
}
