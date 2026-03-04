import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ConfirmationModal from '../../components/ConfirmationModal/ConfirmationModal'
import { useCart } from '../../context/CartContext'
import { buildWhatsAppUrl, validateOrderForm } from '../../services/orderRequest'
import styles from './CheckoutPage.module.css'

const initialForm = {
  fullName: '',
  phone: '',
  fullAddress: '',
  pincode: '',
}

function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, subtotal, clearCart } = useCart()
  const [formData, setFormData] = useState(initialForm)
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState('')
  const [isWhatsappModalOpen, setIsWhatsappModalOpen] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleWhatsAppOrder = () => {
    const validationError = validateOrderForm(formData)
    if (validationError) {
      setStatusType('error')
      setStatusMessage(validationError)
      return
    }

    setStatusType('')
    setStatusMessage('')
    setIsWhatsappModalOpen(true)
  }

  const confirmWhatsAppOrder = () => {
    const orderPayload = {
      customer: {
        fullName: formData.fullName,
        phone: formData.phone,
        fullAddress: formData.fullAddress,
        pincode: formData.pincode,
      },
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
      })),
      total: subtotal,
      createdAt: new Date().toISOString(),
      method: 'whatsapp',
    }

    window.localStorage.setItem('lastOrder', JSON.stringify(orderPayload))
    clearCart()

    const whatsappUrl = buildWhatsAppUrl(formData, cartItems, subtotal)
    setIsWhatsappModalOpen(false)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    navigate('/order-success')
  }

  if (!cartItems.length) {
    return (
      <section className="section-space container">
        <h1>Place Order Details</h1>
        <p>Your cart is empty. Add products before placing an order.</p>
        <Link to="/products" className="btn-primary">
          Browse Products
        </Link>
      </section>
    )
  }

  return (
    <section className="section-space container">
      <h1>Place Order Details</h1>

      <div className={styles.layout}>
        <div className={styles.formSection}>
          <h3>Customer Details</h3>
          <div className={styles.grid}>
            <label>
              Full Name
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Phone
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </label>

            <label className={styles.fullWidth}>
              Full Address
              <textarea
                name="fullAddress"
                value={formData.fullAddress}
                onChange={handleChange}
                rows={4}
                required
              />
            </label>

            <label>
              Pincode
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className={styles.methodBox}>
            <button
              type="button"
              className={styles.whatsappButton}
              onClick={handleWhatsAppOrder}
            >
              <span className={styles.whatsappIcon} aria-hidden>
                
              </span>
              Place Order via WhatsApp
            </button>
            {statusMessage && (
              <p
                className={
                  statusType === 'error' ? styles.statusError : styles.statusSuccess
                }
              >
                {statusMessage}
              </p>
            )}
          </div>
        </div>

        <aside className={styles.summary}>
          <h3>Cart Summary</h3>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.summaryItem}>
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>₹{item.discountedPrice * item.quantity}</span>
            </div>
          ))}
          <div className={styles.total}>
            <span>Total Price</span>
            <strong>₹{subtotal}</strong>
          </div>
        </aside>
      </div>

      <ConfirmationModal
        isOpen={isWhatsappModalOpen}
        title="Are you sure you want to place this order?"
        message="Please confirm to continue. Your cart will be cleared and you will be redirected to WhatsApp."
        confirmText="Yes, Place Order"
        cancelText="Cancel"
        onCancel={() => setIsWhatsappModalOpen(false)}
        onConfirm={confirmWhatsAppOrder}
      />
    </section>
  )
}

export default CheckoutPage
