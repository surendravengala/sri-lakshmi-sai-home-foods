const WHATSAPP_NUMBER = '916360572840'

function formatCurrency(amount) {
  return `₹${amount}`
}

function formatOrderLines(cartItems) {
  return cartItems
    .map(
      (item) =>
        `* ${item.name} x${item.quantity}\n${formatCurrency(item.discountedPrice)} (MRP ${formatCurrency(item.originalPrice)})`,
    )
    .join('\n\n')
}

export function validateOrderForm(customer) {
  const name = customer.fullName.trim()
  const phone = customer.phone.trim()
  const address = customer.fullAddress.trim()
  const pincode = customer.pincode.trim()

  if (!name || !phone || !address || !pincode) {
    return 'Please fill all customer details.'
  }

  if (!/^[A-Za-z ]{2,}$/.test(name)) {
    return 'Please enter a valid full name.'
  }

  if (!/^\d{10,13}$/.test(phone)) {
    return 'Phone number must be 10 to 13 digits.'
  }

  if (!/^\d{6}$/.test(pincode)) {
    return 'Pincode must be 6 digits.'
  }

  return ''
}

export function buildWhatsAppUrl(customer, cartItems, subtotal) {
  const message = [
    'Hello Sri Lakshmi Sai Home Foods,',
    'I would like to place an order.',
    '',
    'Customer Details:',
    `Name: ${customer.fullName}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.fullAddress}`,
    `Pincode: ${customer.pincode}`,
    '',
    'Products:',
    formatOrderLines(cartItems),
    '',
    `Total: ${formatCurrency(subtotal)}`,
  ].join('\n')

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
