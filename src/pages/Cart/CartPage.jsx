import { Link, useNavigate } from 'react-router-dom'
import ConfirmationModal from '../../components/ConfirmationModal/ConfirmationModal'
import { useCart } from '../../context/CartContext'
import styles from './CartPage.module.css'
import { useState } from 'react'

function CartPage() {
  const navigate = useNavigate()
  const {
    cartItems,
    subtotal,
    originalSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart()
  const [isClearModalOpen, setIsClearModalOpen] = useState(false)

  const deliveryNote = 'Delivery charges may apply'

  if (!cartItems.length) {
    return (
      <section className="section-space container">
        <h1>Your Cart Is Empty</h1>
        <p>Add your favorite snacks and sweets to continue.</p>
        <Link to="/products" className="btn-primary">
          Browse Products
        </Link>
      </section>
    )
  }

  const handleDecrease = (itemId, quantity) => {
    if (quantity <= 1) {
      return
    }
    updateQuantity(itemId, quantity - 1)
  }

  const handleIncrease = (itemId, quantity) => {
    updateQuantity(itemId, quantity + 1)
  }

  const handleClearCart = () => {
    clearCart()
    setIsClearModalOpen(false)
  }

  return (
    <section className="section-space container">
      <h1>Cart</h1>

      <div className={styles.layout}>
        <div className={styles.list}>
          {cartItems.map((item) => (
            <article key={item.id} className={styles.item}>
              <img src={item.image} alt={item.name} className={styles.image} />

              <div className={styles.info}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.priceRow}>
                  <span className={styles.priceCurrent}>₹{item.discountedPrice}</span>
                  {item.originalPrice !== item.discountedPrice && (
                    <span className={styles.priceOriginal}>₹{item.originalPrice}</span>
                  )}
                </p>
              </div>

              <div className={styles.qtyWrap}>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  onClick={() => handleDecrease(item.id, item.quantity)}
                  disabled={item.quantity === 1}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className={styles.qtyValue}>{item.quantity}</span>
                <button
                  type="button"
                  className={styles.qtyBtn}
                  onClick={() => handleIncrease(item.id, item.quantity)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <p className={styles.lineTotal}>
                {item.quantity} x ₹{item.discountedPrice} = ₹
                {item.discountedPrice * item.quantity}
              </p>

              <button
                type="button"
                className={styles.remove}
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove item"
              >
                🗑
              </button>
            </article>
          ))}
        </div>

        <aside className={styles.summary}>
          <h3>Order Summary</h3>
          <div className={styles.row}>
            <span>Subtotal</span>
            <strong>₹{subtotal}</strong>
          </div>
          <p className={styles.note}>{deliveryNote}</p>
          <div className={`${styles.row} ${styles.total}`}>
            <span>Total Amount</span>
            <strong>₹{subtotal}</strong>
          </div>
          {originalSubtotal !== subtotal && (
            <p className={styles.totalOriginal}>₹{originalSubtotal}</p>
          )}

          <div className={styles.summaryActions}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsClearModalOpen(true)}
            >
              Clear Cart
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate('/place-order')}
            >
              Proceed to Place Order
            </button>
          </div>
        </aside>
      </div>

      <ConfirmationModal
        isOpen={isClearModalOpen}
        title="Are you sure you want to clear the cart?"
        message="This will remove all items from your cart."
        confirmText="Yes, Clear Cart"
        cancelText="Cancel"
        onCancel={() => setIsClearModalOpen(false)}
        onConfirm={handleClearCart}
      />
    </section>
  )
}

export default CartPage
