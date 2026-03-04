import styles from './Sections.module.css'

const testimonials = [
  {
    id: 1,
    name: 'Sowmya R, Hyderabad',
    review:
      'The chicken pickle boneless was fresh and perfectly spiced. Tastes exactly like homemade.',
  },
  {
    id: 2,
    name: 'Madhavi P, Vijayawada',
    review:
      'Chekkalu and karapusa were very crispy and not oily. Excellent quality and neat packing.',
  },
  {
    id: 3,
    name: 'Kiran T, Guntur',
    review:
      'Mutton pickle flavor is authentic Andhra style. We reordered again for our family gathering.',
  },
  {
    id: 4,
    name: 'Vani S, Bengaluru',
    review:
      'Dryfruit laddu was rich and fresh. Great balance of sweetness and premium ingredients.',
  },
  {
    id: 5,
    name: 'Ramesh K, Visakhapatnam',
    review:
      'Nuvvula karam podi with hot rice is amazing. True homemade taste and aroma.',
  },
  {
    id: 6,
    name: 'Harini M, Tirupati',
    review:
      'Tomato pickle had the right tang and spice. Packaging was secure and clean.',
  },
  {
    id: 7,
    name: 'Anil C, Rajahmundry',
    review:
      'Special boondi mithai and mysore pak were soft and fresh. Perfect for festivals.',
  },
  {
    id: 8,
    name: 'Lakshmi D, Kurnool',
    review:
      'Karvepaku podi quality is excellent and consistent. We use it almost every day now.',
  },
  {
    id: 9,
    name: 'Deepthi N, Nellore',
    review:
      'Avakaya and nimbu pickle both tasted traditional. Exactly what we were looking for.',
  },
  {
    id: 10,
    name: 'Pradeep V, Warangal',
    review:
      'Fast delivery, clean packaging, and genuine homemade freshness in every item.',
  },
]

function TestimonialsSection() {
  return (
    <section className="section-space container">
      <div className={styles.head}>
        <h2>Customer Testimonials</h2>
      </div>

      <div className={styles.testimonialGrid}>
        {testimonials.map((item) => (
          <article key={item.id} className={styles.testimonialCard}>
            <p className={styles.stars}>★★★★★</p>
            <p>{item.review}</p>
            <h4>{item.name}</h4>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection
