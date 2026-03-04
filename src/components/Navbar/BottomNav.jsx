import { NavLink } from 'react-router-dom'
import styles from './BottomNav.module.css'

const navItems = [
  { label: 'Home', path: '/', icon: '⌂' },
  { label: 'Products', path: '/products', icon: '◫' },
  { label: 'About Us', path: '/about', icon: 'ℹ' },
  { label: 'Favorites', path: '/favorites', icon: '♡' },
  { label: 'Cart', path: '/cart', icon: '🛒' },
]

function BottomNav({ itemCount, favoriteCount }) {
  return (
    <nav className={styles.bottomNav} aria-label="Mobile bottom navigation">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            isActive ? `${styles.item} ${styles.active}` : styles.item
          }
        >
          <span className={styles.iconWrap}>
            <span className={styles.icon} aria-hidden>
              {item.icon}
            </span>
            {item.path === '/cart' && itemCount > 0 && (
              <span className={styles.badge}>{itemCount}</span>
            )}
            {item.path === '/favorites' && favoriteCount > 0 && (
              <span className={styles.badge}>{favoriteCount}</span>
            )}
          </span>
          <span className={styles.label}>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
