import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import QuantitySelector from '../../components/QuantitySelector/QuantitySelector'
import { useCart } from '../../context/CartContext'
import { useFavorites } from '../../context/FavoritesContext'
import products from '../../data/products.json'
import styles from './ProductDetailPage.module.css'

function ProductDetailPage() {
  const { productId } = useParams()
  const { addToCart } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [quantity, setQuantity] = useState(1)

  const product = useMemo(
    () => products.find((item) => String(item.id) === productId),
    [productId],
  )

  if (!product) {
    return (
      <section className="section-space container">
        <h1>Product not found</h1>
        <Link to="/products" className="text-link">
          Back to products
        </Link>
      </section>
    )
  }

  const handleAdd = () => {
    addToCart(product, quantity)
  }

  const favorite = isFavorite(product.id)
  const hasDualPrice = product.originalPrice !== product.discountedPrice

  return (
    <section className="section-space container">
      <div className={styles.layout}>
        <img src={product.image} alt={product.name} className={styles.image} />

        <div className={styles.info}>
          <p className={styles.category}>{product.category}</p>
          <h1>{product.name}</h1>
          <p className={styles.description}>{product.description}</p>
          <div className={styles.priceRow}>
            <p className={styles.priceCurrent}>₹{product.discountedPrice}</p>
            {hasDualPrice && (
              <p className={styles.priceOriginal}>₹{product.originalPrice}</p>
            )}
          </div>
          <p className={styles.weight}>Pack Size: {product.weight}</p>

          <div className={styles.cartAction}>
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <button type="button" className="btn-primary" onClick={handleAdd}>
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
      </div>
    </section>
  )
}

export default ProductDetailPage
