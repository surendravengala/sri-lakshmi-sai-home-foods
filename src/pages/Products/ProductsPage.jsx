import { useMemo, useState } from 'react'
import ProductCard from '../../components/ProductCard/ProductCard'
import products from '../../data/products.json'
import styles from './ProductsPage.module.css'

const categoryFilters = [
  'All',
  'Non Veg Pickles',
  'Veg Pickles',
  'Andhra Snacks',
  'Homemade Podis',
]

function ProductsPage({ searchTerm }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return products.filter((product) => {
      const categoryMatch =
        activeCategory === 'All' || product.category === activeCategory
      const searchMatch = product.name.toLowerCase().includes(query)
      return categoryMatch && searchMatch
    })
  }, [activeCategory, searchTerm])

  return (
    <section className="section-space container">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Our Collection</p>
          <h1>Traditional Sweets, Savouries, Pickles & Snacks</h1>
          <p>Use filters or search to quickly find your favorites.</p>
        </div>
      </div>

      <div className={styles.filters}>
        {categoryFilters.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={
              activeCategory === category
                ? `${styles.filterBtn} ${styles.filterActive}`
                : styles.filterBtn
            }
          >
            {category}
          </button>
        ))}
      </div>

      {filteredProducts.length ? (
        <div className="grid-cards">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>
            {searchTerm.trim()
              ? `No products found for "${searchTerm.trim()}"`
              : 'No products found for current filters.'}
          </p>
        </div>
      )}
    </section>
  )
}

export default ProductsPage
