import { LoginForm } from "../components/auth";

export const Step2Content = () => (
  <section style={styles.section}>
    <h2 style={styles.heading}>Step 2: Multiple Contexts & Complex State</h2>
    <p style={styles.description}>
      Learn how to compose multiple contexts together and manage their
      interactions.
    </p>
    <p style={styles.description}>
      <strong>What you'll learn:</strong>
    </p>
    <ul style={styles.list}>
      <li>Using multiple contexts in the same app</li>
      <li>Provider composition and nesting order</li>
      <li>Context interaction patterns</li>
      <li>Separation of concerns</li>
    </ul>

    <div style={styles.demoContainer}>
      <h3 style={styles.demoTitle}>Live Demo - Auth with Notifications:</h3>
      <p style={styles.description}>
        Notice how logging in triggers a notification from the Notification
        context. The contexts work together!
      </p>
      <div style={styles.demo}>
        <LoginForm />
      </div>
    </div>

    <div style={styles.codeContainer}>
      <h3 style={styles.codeTitle}>Key Files:</h3>
      <ul style={styles.list}>
        <li>
          <code>src/contexts/auth/AuthContext.tsx</code> - Auth context
        </li>
        <li>
          <code>src/contexts/notifications/NotificationContext.tsx</code> -
          Notifications context
        </li>
        <li>
          <code>src/components/auth/LoginForm.tsx</code> - Consumer that uses
          both contexts
        </li>
      </ul>
    </div>

    <div style={styles.conceptContainer}>
      <h3 style={styles.conceptTitle}>Provider Order Matters:</h3>
      <pre style={styles.codeBlock}>{`<ThemeProvider>
  <AuthProvider>
    <NotificationProvider>
      <App />
    </NotificationProvider>
  </AuthProvider>
</ThemeProvider>`}</pre>
      <p style={styles.description}>
        Place providers from least to most frequently updated to optimize
        performance.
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
  conceptContainer: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#fffacd",
    borderRadius: "6px",
    border: "1px solid #ffd700",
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
