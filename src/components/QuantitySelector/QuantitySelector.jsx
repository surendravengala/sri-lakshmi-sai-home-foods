import styles from './QuantitySelector.module.css'

function QuantitySelector({ value, min = 1, onChange }) {
  const decrease = () => {
    if (value > min) onChange(value - 1)
  }

  const increase = () => {
    onChange(value + 1)
  }

  return (
    <div className={styles.selector}>
      <button type="button" onClick={decrease} aria-label="Decrease quantity">
        -
      </button>
      <span>{value}</span>
      <button type="button" onClick={increase} aria-label="Increase quantity">
        +
      </button>
    </div>
  )
}

export default QuantitySelector
