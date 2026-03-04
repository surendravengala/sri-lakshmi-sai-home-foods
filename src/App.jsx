import { useMemo, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import products from './data/products.json'
import AboutPage from './pages/About/AboutPage'
import CartPage from './pages/Cart/CartPage'
import CheckoutPage from './pages/Checkout/CheckoutPage'
import FavoritesPage from './pages/Favorites/FavoritesPage'
import HomePage from './pages/Home/HomePage'
import OrderSuccessPage from './pages/OrderSuccess/OrderSuccessPage'
import ProductDetailPage from './pages/ProductDetail/ProductDetailPage'
import ProductsPage from './pages/Products/ProductsPage'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return []
    }

    return products
      .filter((product) => product.name.toLowerCase().includes(query))
      .slice(0, 6)
  }, [searchTerm])

  return (
    <div className="app-shell">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        searchResults={searchResults}
      />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/products"
            element={
              <ProductsPage searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            }
          />
          <Route path="/products/:productId" element={<ProductDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/favorites"
            element={
              <FavoritesPage searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            }
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/place-order" element={<CheckoutPage />} />
          <Route path="/checkout" element={<Navigate to="/cart" replace />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
