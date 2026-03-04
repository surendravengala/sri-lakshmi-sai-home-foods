import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useFavorites } from '../../context/FavoritesContext'
import products from '../../data/products.json'
import BottomNav from './BottomNav'
import MobileHeader from './MobileHeader'
import SearchDropdown from './SearchDropdown'
import styles from './Navbar.module.css'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About Us', path: '/about' },
  { label: 'Favorites', path: '/favorites' },
  { label: 'Cart', path: '/cart' },
]

function Navbar({ searchTerm, setSearchTerm }) {
  const { itemCount } = useCart()
  const { favoriteCount } = useFavorites()
  const navigate = useNavigate()
  const location = useLocation()
  const desktopSearchRef = useRef(null)
  const mobileSearchRef = useRef(null)
  const keepSearchOnProductsRef = useRef(false)
  const debounceTimerRef = useRef(null)

  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [debouncedTerm, setDebouncedTerm] = useState(searchTerm)

  const suggestions = useMemo(() => {
    const query = debouncedTerm.trim().toLowerCase()
    if (!query) {
      return []
    }

    return products
      .filter((product) => product.name.toLowerCase().includes(query))
      .slice(0, 8)
  }, [debouncedTerm])

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    if (keepSearchOnProductsRef.current && location.pathname === '/products') {
      keepSearchOnProductsRef.current = false
      return
    }

    setSearchTerm('')
  }, [location.pathname, setSearchTerm])

  useEffect(
    () => () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    },
    [],
  )

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (
        desktopSearchRef.current?.contains(event.target) ||
        mobileSearchRef.current?.contains(event.target)
      ) {
        return
      }

      setIsSearchFocused(false)
      setActiveIndex(-1)
    }

    document.addEventListener('mousedown', handleDocumentClick)
    return () => document.removeEventListener('mousedown', handleDocumentClick)
  }, [])

  const isDropdownOpen = isSearchFocused && searchTerm.trim().length >= 1

  const clearSearchUiState = () => {
    setIsSearchFocused(false)
    setActiveIndex(-1)
  }

  const clearSearchAll = () => {
    setSearchTerm('')
    setDebouncedTerm('')
    clearSearchUiState()
  }

  const selectSuggestion = (productId) => {
    clearSearchAll()
    navigate(`/products/${productId}`)
  }

  const handleSearchChange = (value) => {
    setSearchTerm(value)
    setActiveIndex(-1)

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current)
    }

    debounceTimerRef.current = setTimeout(() => {
      setDebouncedTerm(value)
    }, 300)

    if (value.trim().length >= 1) {
      setIsSearchFocused(true)
    }
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Escape') {
      clearSearchUiState()
      return
    }

    if (!isDropdownOpen || !suggestions.length) {
      if (event.key === 'Enter' && searchTerm.trim()) {
        keepSearchOnProductsRef.current = true
        clearSearchUiState()
        navigate('/products')
      }
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % suggestions.length)
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1,
      )
      return
    }

    if (event.key === 'Enter') {
      event.preventDefault()

      if (activeIndex >= 0 && suggestions[activeIndex]) {
        selectSuggestion(suggestions[activeIndex].id)
        return
      }

      keepSearchOnProductsRef.current = true
      clearSearchUiState()
      navigate('/products')
    }
  }

  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <nav className={styles.desktopNav}>
            <Link to="/" className={styles.brand}>
              <img
                src={`${import.meta.env.BASE_URL}sai_food.jpeg`}
                alt="Sri Lakshmi Sai Home Foods"
                className={styles.logo}
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <span>Sri Lakshmi Sai Home Foods</span>
            </Link>

            <div className={styles.searchWrap} ref={desktopSearchRef}>
              <input
                type="search"
                placeholder="Search sweets, snacks, pickles..."
                value={searchTerm}
                onChange={(event) => handleSearchChange(event.target.value)}
                onFocus={() => setIsSearchFocused(searchTerm.trim().length >= 1)}
                onKeyDown={handleSearchKeyDown}
                className={styles.search}
              />
              <SearchDropdown
                isOpen={isDropdownOpen}
                suggestions={suggestions}
                query={searchTerm}
                activeIndex={activeIndex}
                onSelect={selectSuggestion}
                onHover={setActiveIndex}
              />
            </div>

            <div className={styles.links}>
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? `${styles.link} ${styles.active}` : styles.link
                  }
                >
                  {item.label}
                  {item.path === '/favorites' && favoriteCount > 0 && (
                    <span className={styles.badge}>{favoriteCount}</span>
                  )}
                  {item.path === '/cart' && (
                    <span className={styles.cartIcon} aria-hidden>
                      🛒
                    </span>
                  )}
                  {item.path === '/cart' && itemCount > 0 && (
                    <span className={styles.badge}>{itemCount}</span>
                  )}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>

        <MobileHeader
          searchRef={mobileSearchRef}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onFocus={() => setIsSearchFocused(searchTerm.trim().length >= 1)}
          onKeyDown={handleSearchKeyDown}
          dropdownOpen={isDropdownOpen}
          suggestions={suggestions}
          query={searchTerm}
          activeIndex={activeIndex}
          onSelect={selectSuggestion}
          onHover={setActiveIndex}
        />
      </header>

      <BottomNav itemCount={itemCount} favoriteCount={favoriteCount} />
    </>
  )
}

export default Navbar
