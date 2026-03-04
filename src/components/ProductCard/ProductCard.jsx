import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useFavorites } from '../../context/FavoritesContext'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(product.id)
  const hasDualPrice = product.originalPrice !== product.discountedPrice

  return (
    <article className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imageWrap}>
        <img src={product.image} alt={product.name} className={styles.image} />
      </Link>

      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <Link to={`/products/${product.id}`} className={styles.name}>
          {product.name}
        </Link>
        <p className={styles.desc}>{product.shortDescription}</p>

        <div className={styles.meta}>
          <p className={styles.priceRow}>
            <span className={styles.priceCurrent}>₹{product.discountedPrice}</span>
            {hasDualPrice && (
              <span className={styles.priceOriginal}>₹{product.originalPrice}</span>
            )}
          </p>
          <span className={styles.weight}>{product.weight}</span>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => addToCart(product, 1)}
          >
            Add To Cart
          </button>
          <button
            type="button"
            className={favorite ? styles.favoriteActive : styles.favoriteBtn}
            onClick={() => toggleFavorite(product.id)}
          >
            {favorite ? 'Favorited' : 'Add Favorite'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
