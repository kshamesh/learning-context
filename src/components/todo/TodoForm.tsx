import { useState, memo } from "react";
import { useTodo } from "../../contexts/todo";
import { useNotification } from "../../contexts/notifications";
import type { Todo } from "../../contexts/todo";

// ✅ Memoized component - only re-renders if props change
const TodoStats = memo(function TodoStats({
  completedCount,
  activeCount,
  highPriorityCount,
  completionPercentage,
}: {
  completedCount: number;
  activeCount: number;
  highPriorityCount: number;
  completionPercentage: number;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "15px",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          padding: "15px",
          backgroundColor: "#d1ecf1",
          borderLeft: "4px solid #17a2b8",
          borderRadius: "4px",
        }}
      >
        <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>Total</p>
        <p
          style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "bold" }}
        >
          {completedCount + activeCount}
        </p>
      </div>

      <div
        style={{
          padding: "15px",
          backgroundColor: "#d4edda",
          borderLeft: "4px solid #28a745",
          borderRadius: "4px",
        }}
      >
        <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>
          Completed
        </p>
        <p
          style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "bold" }}
        >
          {completedCount}
        </p>
      </div>

      <div
        style={{
          padding: "15px",
          backgroundColor: "#fff3cd",
          borderLeft: "4px solid #ffc107",
          borderRadius: "4px",
        }}
      >
        <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>Active</p>
        <p
          style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "bold" }}
        >
          {activeCount}
        </p>
      </div>

      <div
        style={{
          padding: "15px",
          backgroundColor: "#f8d7da",
          borderLeft: "4px solid #dc3545",
          borderRadius: "4px",
        }}
      >
        <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>
          High Priority
        </p>
        <p
          style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "bold" }}
        >
          {highPriorityCount}
        </p>
      </div>

      <div
        style={{
          padding: "15px",
          backgroundColor: "#e2e3e5",
          borderLeft: "4px solid #6c757d",
          borderRadius: "4px",
        }}
      >
        <p style={{ margin: "0", fontSize: "12px", color: "#666" }}>Progress</p>
        <p
          style={{ margin: "5px 0 0 0", fontSize: "24px", fontWeight: "bold" }}
        >
          {completionPercentage}%
        </p>
      </div>
    </div>
  );
});

export default function TodoForm() {
  const {
    todos,
    addTodo,
    clearCompleted,
    completedCount,
    activeCount,
    highPriorityCount,
    getCompletionPercentage,
  } = useTodo();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Todo["priority"]>("medium");
  const { addNotification } = useNotification();

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      addNotification("Please enter a todo title", "warning");
      return;
    }

    addTodo(title, priority);
    addNotification(`Todo added with ${priority} priority`, "success");
    setTitle("");
    setPriority("medium");
  };

  const handleClearCompleted = () => {
    if (completedCount === 0) {
      addNotification("No completed todos to clear", "info");
      return;
    }

    clearCompleted();
    addNotification(`Cleared ${completedCount} completed todos`, "success");
  };

  return (
    <div>
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <h3>Add New Todo</h3>
        <form onSubmit={handleAddTodo}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Title:
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter todo title..."
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #ddd",
                fontSize: "14px",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "5px" }}>
              Priority:
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Todo["priority"])}
              style={{
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid #ddd",
                cursor: "pointer",
              }}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Add Todo
          </button>
        </form>
      </div>

      {todos.length > 0 && (
        <>
          <TodoStats
            completedCount={completedCount}
            activeCount={activeCount}
            highPriorityCount={highPriorityCount}
            completionPercentage={getCompletionPercentage()}
          />

          {completedCount > 0 && (
            <button
              onClick={handleClearCompleted}
              style={{
                marginBottom: "20px",
                padding: "8px 16px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Clear Completed ({completedCount})
            </button>
          )}
        </>
      )}
    </div>
  );
}
