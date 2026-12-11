function QuantitySelector({
  value,
  max,
  onChange,
  disabled = false,
}) {
  const isDisabled = disabled || max < 1;

  return (
    <div
      className="quantity-selector"
      role="group"
      aria-label="Seleccionar cantidad"
    >
      <button
        type="button"
        className="quantity-button"
        disabled={isDisabled || value <= 1}
        onClick={() => onChange(value - 1)}
        aria-label="Disminuir cantidad"
      >
        −
      </button>

      <span
        className="quantity-value"
        aria-live="polite"
      >
        {isDisabled ? 0 : value}
      </span>

      <button
        type="button"
        className="quantity-button"
        disabled={isDisabled || value >= max}
        onClick={() => onChange(value + 1)}
        aria-label="Aumentar cantidad"
      >
        +
      </button>
    </div>
  );
}

export default QuantitySelector;