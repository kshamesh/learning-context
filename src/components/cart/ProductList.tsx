import { useCart } from "../../contexts/cart";
import { useNotification } from "../../contexts/notifications";

// Sample products
const PRODUCTS = [
  { id: "1", name: "Laptop", price: 999.99 },
  { id: "2", name: "Mouse", price: 29.99 },
  { id: "3", name: "Keyboard", price: 79.99 },
  { id: "4", name: "Monitor", price: 299.99 },
  { id: "5", name: "Headphones", price: 149.99 },
];

export default function ProductList() {
  const { addItem } = useCart();
  const { addNotification } = useNotification();

  const handleAddProduct = (product: (typeof PRODUCTS)[0]) => {
    addItem(product);
    addNotification(`${product.name} added to cart!`, "success");
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      <h3>Products</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
        }}
      >
        {PRODUCTS.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <h4>{product.name}</h4>
            <p style={{ fontSize: "20px", fontWeight: "bold" }}>
              ${product.price.toFixed(2)}
            </p>
            <button
              onClick={() => handleAddProduct(product)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
