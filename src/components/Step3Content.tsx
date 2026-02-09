import { ProductList, CartSummary } from "../components/cart";

export const Step3Content = () => (
  <section style={styles.section}>
    <h2 style={styles.heading}>
      Step 3: Context + useReducer for Complex Logic
    </h2>
    <p style={styles.description}>
      Learn how to use useReducer with Context for managing complex state with
      predictable updates.
    </p>
    <p style={styles.description}>
      <strong>What you'll learn:</strong>
    </p>
    <ul style={styles.list}>
      <li>When to use useReducer vs useState</li>
      <li>Reducer function pattern</li>
      <li>Action types and action creators</li>
      <li>Complex state transitions</li>
      <li>Derived state from context</li>
    </ul>

    <div style={styles.demoContainer}>
      <h3 style={styles.demoTitle}>Live Demo - Shopping Cart:</h3>
      <p style={styles.description}>
        Add products to cart, update quantities, and see automatic calculations.
        The cart state is managed by a reducer!
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <ProductList />
        <CartSummary />
      </div>
    </div>

    <div style={styles.codeContainer}>
      <h3 style={styles.codeTitle}>Key Files:</h3>
      <ul style={styles.list}>
        <li>
          <code>src/contexts/cart/CartContext.tsx</code> - Context with
          useReducer
        </li>
        <li>
          <code>src/contexts/cart/useCart.ts</code> - Custom hook
        </li>
        <li>
          <code>src/components/cart/</code> - Consumer components
        </li>
      </ul>
    </div>

    <div style={styles.conceptContainer}>
      <h3 style={styles.conceptTitle}>Reducer Pattern:</h3>
      <pre style={styles.codeBlock}>{`const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      // Handle adding item
    case 'REMOVE_ITEM':
      // Handle removing item
    default:
      return state;
  }
};`}</pre>
      <p style={styles.description}>
        Reducers make state updates predictable and testable.
      </p>
    </div>
  </section>
);

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: "20px",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#333",
  },
  description: {
    fontSize: "16px",
    color: "#666",
    lineHeight: "1.6",
    marginBottom: "15px",
  },
  list: {
    fontSize: "15px",
    color: "#666",
    lineHeight: "1.8",
  },
  demoContainer: {
    marginTop: "30px",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
  },
  demoTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#333",
  },
  codeContainer: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f5f5f5",
    borderRadius: "6px",
    border: "1px solid #ddd",
  },
  codeTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
  conceptContainer: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#e8f4f8",
    borderRadius: "6px",
    border: "1px solid #80deea",
    textAlign: "left" as const,
  },
  conceptTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
  codeBlock: {
    backgroundColor: "#f5f5f5",
    padding: "15px",
    borderRadius: "4px",
    fontSize: "13px",
    fontFamily: "'Courier New', monospace",
    overflowX: "auto" as const,
    marginBottom: "10px",
    border: "1px solid #ddd",
    textAlign: "left" as const,
    whiteSpace: "pre-wrap" as const,
    wordWrap: "break-word" as const,
    color: "#333",
  },
};
