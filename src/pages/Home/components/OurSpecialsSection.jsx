import ProductCard from '../../../components/ProductCard/ProductCard'
import products from '../../../data/products.json'
import styles from './Sections.module.css'

const specialProductIds = [1, 3, 10, 17]

function OurSpecialsSection() {
  const specials = specialProductIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)

  return (
    <section className="section-space container">
      <div className={styles.head}>
        <h2>Our Specials</h2>
        <p>Handpicked traditional favorites</p>
      </div>

      <div className="grid-cards">
        {specials.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default OurSpecialsSection
