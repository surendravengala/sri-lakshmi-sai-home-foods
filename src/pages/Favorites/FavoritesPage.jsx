import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard/ProductCard'
import { useFavorites } from '../../context/FavoritesContext'
import products from '../../data/products.json'
import styles from './FavoritesPage.module.css'

function FavoritesPage({ searchTerm, setSearchTerm }) {
  const { favoriteIds } = useFavorites()
  const query = searchTerm.trim().toLowerCase()

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  const filteredFavorites = favoriteProducts.filter((product) =>
    product.name.toLowerCase().includes(query),
  )

  return (
    <section className="section-space container">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Wishlist</p>
          <h1>Favorites</h1>
        </div>
        <input
          type="search"
          placeholder="Search favorites..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className={styles.search}
        />
      </div>

      {!favoriteProducts.length ? (
        <div className={styles.empty}>
          <p>No favorites yet. Save products to your wishlist.</p>
          <Link to="/products" className="btn-primary">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid-cards">
          {filteredFavorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default FavoritesPage
