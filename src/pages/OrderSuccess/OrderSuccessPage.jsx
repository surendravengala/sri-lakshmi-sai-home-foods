import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './OrderSuccessPage.module.css'

function OrderSuccessPage() {
  const navigate = useNavigate()

  const order = useMemo(() => {
    try {
      const rawOrder = window.localStorage.getItem('lastOrder')
      return rawOrder ? JSON.parse(rawOrder) : null
    } catch {
      return null
    }
  }, [])

  useEffect(() => {
    if (!order) {
      navigate('/', { replace: true })
    }
  }, [navigate, order])

  if (!order) {
    return null
  }

  return (
    <section className="section-space container">
      <div className={styles.card}>
        <div className={styles.icon} aria-hidden>
          ✓
        </div>
        <h1>Order Request Sent Successfully</h1>
        <p className={styles.message}>
          Thank you for ordering from Sri Lakshmi Sai Home Foods. We will
          contact you shortly to confirm your order.
        </p>

        <div className={styles.summary}>
          <h3>Order Summary</h3>
          <p>
            <strong>Customer:</strong> {order.customer.fullName}
          </p>
          <div className={styles.products}>
            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} x {item.quantity}
              </p>
            ))}
          </div>
          <p>
            <strong>Total Amount:</strong> Rs. {order.total}
          </p>
        </div>

        <div className={styles.actions}>
          <Link to="/" className="btn-secondary">
            Back to Home
          </Link>
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  )
}

export default OrderSuccessPage
