import { Link } from 'react-router-dom'
import SearchDropdown from './SearchDropdown'
import styles from './MobileHeader.module.css'

function MobileHeader({
  searchRef,
  searchTerm,
  onSearchChange,
  onFocus,
  onKeyDown,
  dropdownOpen,
  suggestions,
  query,
  activeIndex,
  onSelect,
  onHover,
}) {
  return (
    <div className={styles.mobileHeader}>
      <Link to="/" className={styles.logoWrap} aria-label="Sri Lakshmi Sai Home Foods">
        <img
          src={`${import.meta.env.BASE_URL}sai_food.jpeg`}
          alt="Sri Lakshmi Sai Home Foods"
          className={styles.logo}
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
      </Link>

      <div className={styles.searchWrap} ref={searchRef}>
        <input
          type="search"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          className={styles.search}
        />

        <SearchDropdown
          isOpen={dropdownOpen}
          suggestions={suggestions}
          query={query}
          activeIndex={activeIndex}
          onSelect={onSelect}
          onHover={onHover}
        />
      </div>
    </div>
  )
}

export default MobileHeader
