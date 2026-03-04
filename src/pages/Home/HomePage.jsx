import { Link } from 'react-router-dom'
import BestSellersSection from './components/BestSellersSection'
import OurSpecialsSection from './components/OurSpecialsSection'
import TestimonialsSection from './components/TestimonialsSection'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div>
              <p className={styles.eyebrow}>Authentic Homemade Taste</p>
              <h1>Traditional Andhra Sweets And Snacks, Fresh To Your Home</h1>
              <p className={styles.lead}>
                Authentic homemade pickles, podis, and snacks made in small
                batches. Bringing trusted family-kitchen taste to your home with
                premium quality and hygienic packing.
              </p>

              <div className={styles.actions}>
                <Link to="/products" className="btn-primary">
                  Shop Collection
                </Link>
                <Link to="/cart" className="btn-secondary">
                  View Cart
                </Link>
              </div>
            </div>

            <div className={styles.heroCard}>
              <img
                src={`${import.meta.env.BASE_URL}sai_food.jpeg`}
                alt="Sri Lakshmi Sai Home Foods logo"
              />
              <div>
                <h3>Since 2012</h3>
                <p>
                  Family kitchen recipes with pure ingredients and trusted taste.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OurSpecialsSection />
      <BestSellersSection />
      <TestimonialsSection />
    </>
  )
}

export default HomePage
