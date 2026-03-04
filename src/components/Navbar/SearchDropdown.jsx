import styles from './SearchDropdown.module.css'

function SearchDropdown({
  isOpen,
  suggestions,
  query,
  activeIndex,
  onSelect,
  onHover,
}) {
  if (!isOpen) {
    return null
  }

  return (
    <div className={styles.dropdown}>
      {suggestions.length ? (
        suggestions.map((product, index) => (
          <button
            key={product.id}
            type="button"
            className={
              activeIndex === index
                ? `${styles.item} ${styles.itemActive}`
                : styles.item
            }
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => onHover(index)}
            onClick={() => onSelect(product.id)}
          >
            <img src={product.image} alt={product.name} className={styles.thumb} />
            <span className={styles.name}>{product.name}</span>
            <span className={styles.price}>₹{product.discountedPrice}</span>
          </button>
        ))
      ) : (
        <p className={styles.empty}>No products found for "{query}"</p>
      )}
    </div>
  )
}

export default SearchDropdown
