import { ThemeDisplay, ThemeToggleButton } from "../components/theme";

export const Step1Content = () => (
  <section style={styles.section}>
    <h2 style={styles.heading}>Step 1: Basic Theme Context</h2>
    <p style={styles.description}>
      Learn the fundamentals of React Context API with a simple theme toggle
      example.
    </p>
    <p style={styles.description}>
      <strong>What you'll learn:</strong>
    </p>
    <ul style={styles.list}>
      <li>
        Creating a context with <code>createContext()</code>
      </li>
      <li>Building a provider component</li>
      <li>
        Using the context with <code>useContext()</code>
      </li>
      <li>Creating custom hooks for safe access</li>
    </ul>

    <div style={styles.demoContainer}>
      <h3 style={styles.demoTitle}>Live Demo - Toggle Theme:</h3>
      <div style={styles.demo}>
        <ThemeDisplay />
        <ThemeToggleButton />
      </div>
    </div>

    <div style={styles.codeContainer}>
      <h3 style={styles.codeTitle}>Key Files:</h3>
      <ul style={styles.list}>
        <li>
          <code>src/contexts/theme/ThemeContext.tsx</code> - Context definition
        </li>
        <li>
          <code>src/contexts/theme/useTheme.ts</code> - Custom hook
        </li>
        <li>
          <code>src/components/theme/</code> - Consumer components
        </li>
      </ul>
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
  demo: {
    padding: "15px",
    backgroundColor: "white",
    borderRadius: "6px",
    border: "1px solid #ddd",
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
};
