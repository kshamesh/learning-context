import { useCart } from "../../contexts/cart";

export default function CartSummary() {
  const {
    items,
    itemCount,
    totalPrice,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f0f0f0",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f9f9f9",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h3>Shopping Cart ({itemCount} items)</h3>

      <div style={{ marginBottom: "20px" }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              borderBottom: "1px solid #eee",
            }}
          >
            <div>
              <p style={{ margin: "0 0 5px 0" }}>
                <strong>{item.name}</strong>
              </p>
              <p style={{ margin: "0", fontSize: "14px", color: "#666" }}>
                ${item.price.toFixed(2)} each
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                style={{
                  padding: "5px 10px",
                  cursor: "pointer",
                  backgroundColor: "#f0f0f0",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                }}
              >
                −
              </button>

              <span style={{ minWidth: "30px", textAlign: "center" }}>
                {item.quantity}
              </span>

              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={{
                  padding: "5px 10px",
                  cursor: "pointer",
                  backgroundColor: "#f0f0f0",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                }}
              >
                +
              </button>

              <p style={{ margin: "0", minWidth: "80px", textAlign: "right" }}>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </p>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  padding: "5px 10px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: "2px solid #ddd",
          paddingTop: "15px",
          marginBottom: "15px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <strong>Total:</strong>
          <strong style={{ fontSize: "18px", color: "#28a745" }}>
            ${totalPrice.toFixed(2)}
          </strong>
        </div>
      </div>

      <button
        onClick={clearCart}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Clear Cart
      </button>
    </div>
  );
}
