import { Link } from 'react-router-dom'
import styles from './AboutPage.module.css'

const features = [
  {
    icon: '⌂',
    title: 'Homemade with Care',
    text: 'Prepared in small batches with the warmth and attention of a family kitchen.',
  },
  {
    icon: '✽',
    title: 'Authentic Andhra Taste',
    text: 'Recipes rooted in traditional Andhra cooking and handcrafted spice balance.',
  },
  {
    icon: '✓',
    title: 'Premium Quality Ingredients',
    text: 'We choose trusted ingredients to ensure rich taste, consistency, and purity.',
  },
  {
    icon: '◈',
    title: 'Hygienic Packaging',
    text: 'Each order is packed carefully for freshness, safety, and dependable quality.',
  },
]

function AboutPage() {
  return (
    <section className="section-space">
      <div className="container">
        <header className={styles.hero}>
          <h1>About Sri Lakshmi Sai Home Foods</h1>
          <p>Bringing Authentic Andhra Flavors to Your Home</p>
        </header>

        <section className={styles.section}>
          <h2>Our Journey</h2>
          <p>
            Sri Lakshmi Sai Home Foods began with a simple intention: to share
            the soulful taste of homemade Andhra food with families who miss the
            flavor of traditional kitchens. What started as small-batch
            preparation for close circles has grown into a trusted brand loved by
            customers across regions.
          </p>
          <p>
            Our passion lies in preserving authentic recipes, using time-tested
            methods, and delivering every jar and snack with care. From pickles
            to podis and festive favorites, we remain committed to freshness,
            quality, and the comfort of true homemade taste.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Why Choose Us</h2>
          <div className={styles.featureGrid}>
            {features.map((item) => (
              <article key={item.title} className={styles.featureCard}>
                <span className={styles.icon} aria-hidden>
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.promise}>
          <h2>Our Promise</h2>
          <p>
            We promise fresh preparation, traditional methods, and a consistent
            focus on customer satisfaction. Every product we send reflects our
            commitment to quality, authenticity, and trust.
          </p>
        </section>

        <div className={styles.cta}>
          <Link to="/products" className="btn-primary">
            Explore Our Products
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AboutPage
