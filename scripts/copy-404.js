import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const products = JSON.parse(readFileSync('public/products.json', 'utf8'))

const routes = [
  'catalog',
  ...products.map((product) => `catalog/${product.id}`),
  'catalog/999',
  'category/shoes',
  'category/socks',
  'category/clothes',
  'category/accessories',
  'favorites',
  'cart',
  'order',
]

copyFileSync('dist/index.html', 'dist/404.html')
writeFileSync('dist/.nojekyll', '')

routes.forEach((route) => {
  const target = join('dist', route, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync('dist/index.html', target)
})
