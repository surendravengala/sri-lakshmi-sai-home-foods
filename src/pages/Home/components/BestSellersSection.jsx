import ProductCard from '../../../components/ProductCard/ProductCard'
import products from '../../../data/products.json'
import styles from './Sections.module.css'

const bestSellerIds = [2, 7, 8, 14]

function BestSellersSection() {
  const bestSellers = bestSellerIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)

  return (
    <section className="section-space container">
      <div className={styles.head}>
        <h2>Best Sellers</h2>
        <p>Most loved by our customers</p>
      </div>

      <div className="grid-cards">
        {bestSellers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default BestSellersSection
