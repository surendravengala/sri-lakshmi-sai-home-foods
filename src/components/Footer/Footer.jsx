import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const quickLinks = [
  { name: 'Home', to: '/' },
  { name: 'Products', to: '/products' },
  { name: 'About Us', to: '/about' },
  { name: 'Favorites', to: '/favorites' },
  { name: 'Cart', to: '/cart' },
]

const socialLinks = [
  {
    name: 'WhatsApp',
    href: 'https://wa.me/916360572840',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 3.5A11 11 0 0 0 3.4 16.6L2 22l5.6-1.4a11 11 0 1 0 12.9-17.1Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3.3.9.9-3.2-.2-.3A9 9 0 1 1 12 20.5Zm4.9-6.8c-.3-.1-1.9-.9-2.1-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.5.1-.6l.4-.4.3-.5c.1-.2.1-.4 0-.6l-1-2.3c-.2-.3-.4-.3-.6-.3H7.1c-.2 0-.5.1-.7.4-.2.3-.9 1-.9 2.5s1 2.9 1.1 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.8.6.8.3 1.5.2 2 .1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.2-.6-.3Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11.5 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.2c0-.9.3-1.5 1.6-1.5h1.7V5.1A22 22 0 0 0 14.3 5c-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12s0-3.3-.4-4.8a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.7 2 12 2 12s0 3.3.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.3 22 12 22 12ZM10 15.5v-7l6 3.5-6 3.5Z" />
      </svg>
    ),
  },
]

const contactItems = [
  { label: '+91 91636 057284', icon: '☎' },
  { label: 'orders@srilakshmisaifoods.com', icon: '✉' },
  { label: 'Vijayawada, Andhra Pradesh', icon: '⌂' },
  { label: 'Mon-Sat | 9AM-8PM', icon: '⏰' },
]

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <section className={styles.brandSection}>
            <img
              src={`${import.meta.env.BASE_URL}sai_food.jpeg`}
              alt="Sri Lakshmi Sai Home Foods"
              className={styles.logo}
            />
            <h3 className={styles.title}>Sri Lakshmi Sai Home Foods</h3>
            <p className={styles.description}>
              Authentic homemade Andhra pickles, snacks, and traditional sweets
              made with love and quality ingredients.
            </p>
          </section>

          <section>
            <h4 className={styles.subtitle}>Quick Links</h4>
            <div className={styles.quickLinks}>
              {quickLinks.map((item) => (
                <Link key={item.name} to={item.to} className={styles.quickLink}>
                  {item.name}
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h4 className={styles.subtitle}>Contact Us</h4>
            <div className={styles.contactList}>
              {contactItems.map((item) => (
                <p key={item.label} className={styles.contactItem}>
                  <span className={styles.textIcon}>{item.icon}</span>
                  <span>{item.label}</span>
                </p>
              ))}
            </div>
          </section>

          <section>
            <h4 className={styles.subtitle}>Follow Us</h4>
            <div className={styles.socialList}>
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.name}
                  className={styles.socialItem}
                >
                  <span className={styles.icon}>{item.icon}</span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <p className={styles.copy}>
          Copyright {new Date().getFullYear()} | Sri Lakshmi Sai Home Foods. All
          rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
