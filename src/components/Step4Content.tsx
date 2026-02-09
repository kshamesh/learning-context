import { TodoForm, TodoList } from "../components/todo";

export const Step4Content = () => (
  <section style={styles.section}>
    <h2 style={styles.heading}>
      Step 4: Performance Optimization & Advanced Patterns
    </h2>
    <p style={styles.description}>
      Master performance optimization with useMemo, useCallback, and memo for
      production-ready code.
    </p>
    <p style={styles.description}>
      <strong>What you'll learn:</strong>
    </p>
    <ul style={styles.list}>
      <li>Using useMemo for expensive calculations</li>
      <li>Using useCallback for function memoization</li>
      <li>Memoizing components with React.memo()</li>
      <li>Optimizing context value to prevent unnecessary re-renders</li>
      <li>Measuring and identifying performance bottlenecks</li>
    </ul>

    <div style={styles.demoContainer}>
      <h3 style={styles.demoTitle}>Live Demo - Optimized Todo App:</h3>
      <p style={styles.description}>
        This todo app demonstrates all optimization techniques. Try adding,
        completing, and filtering todos while watching the optimized
        performance!
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "20px",
        }}
      >
        <TodoForm />
        <TodoList />
      </div>
    </div>

    <div style={styles.codeContainer}>
      <h3 style={styles.codeTitle}>Key Files:</h3>
      <ul style={styles.list}>
        <li>
          <code>src/contexts/todo/TodoContext.tsx</code> - Context with all
          optimizations
        </li>
        <li>
          <code>src/contexts/todo/useTodo.ts</code> - Custom hook
        </li>
        <li>
          <code>src/components/todo/</code> - Optimized consumer components
        </li>
      </ul>
    </div>

    <div style={styles.conceptContainer}>
      <h3 style={styles.conceptTitle}>Key Optimizations in This Example:</h3>
      <ul style={styles.list}>
        <li>
          <strong>useMemo:</strong> Memoizes stats calculation to avoid
          recalculating on every render
        </li>
        <li>
          <strong>useCallback:</strong> Memoizes action creators so components
          don't re-render unnecessarily
        </li>
        <li>
          <strong>memo():</strong> Wraps TodoItem and TodoStats to prevent
          re-renders when props don't change
        </li>
        <li>
          <strong>Selector functions:</strong> getTodosByPriority() uses useMemo
          for derived state
        </li>
      </ul>
    </div>

    <div style={styles.tipContainer}>
      <h3 style={styles.tipTitle}>💡 Pro Tip:</h3>
      <p style={styles.description}>
        Only optimize when necessary! Start simple, measure performance with
        React DevTools Profiler, then optimize bottlenecks.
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
    backgroundColor: "#f0f8ff",
    borderRadius: "6px",
    border: "1px solid #87ceeb",
    textAlign: "left" as const,
  },
  conceptTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
  tipContainer: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f0fff4",
    borderRadius: "6px",
    border: "1px solid #90ee90",
    textAlign: "left" as const,
  },
  tipTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
    color: "#333",
  },
};
