import { useState, memo } from "react";
import { useTodo } from "../../contexts/todo";
import { useNotification } from "../../contexts/notifications";
import type { Todo } from "../../contexts/todo";

// ✅ Step 4 Concept: Memoized Component
// This component only re-renders if its props change
// Since we're using memo, it won't re-render just because parent re-rendered
const TodoItem = memo(function TodoItem({
  todo,
  onToggle,
  onDelete,
  onUpdatePriority,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdatePriority: (id: string, priority: Todo["priority"]) => void;
}) {
  const getPriorityColor = (priority: Todo["priority"]) => {
    switch (priority) {
      case "high":
        return "#dc3545";
      case "medium":
        return "#ffc107";
      case "low":
        return "#28a745";
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px",
        borderLeft: `4px solid ${getPriorityColor(todo.priority)}`,
        backgroundColor: todo.completed ? "#f0f0f0" : "#fff",
        borderRadius: "4px",
        marginBottom: "8px",
        gap: "12px",
      }}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        style={{ cursor: "pointer", width: "20px", height: "20px" }}
      />

      <div style={{ flex: 1 }}>
        <p
          style={{
            margin: "0",
            textDecoration: todo.completed ? "line-through" : "none",
            color: todo.completed ? "#999" : "#000",
          }}
        >
          {todo.title}
        </p>
        <small style={{ color: "#666" }}>
          Created: {todo.createdAt.toLocaleDateString()}
        </small>
      </div>

      <select
        value={todo.priority}
        onChange={(e) =>
          onUpdatePriority(todo.id, e.target.value as Todo["priority"])
        }
        style={{
          padding: "4px 8px",
          borderColor: getPriorityColor(todo.priority),
          borderWidth: "2px",
          cursor: "pointer",
        }}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button
        onClick={() => onDelete(todo.id)}
        style={{
          padding: "6px 12px",
          backgroundColor: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
});

export default function TodoList() {
  const { todos, toggleTodo, deleteTodo, updatePriority, activeCount } =
    useTodo();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const { addNotification } = useNotification();

  // Filter todos based on current filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const handleDelete = (id: string) => {
    deleteTodo(id);
    addNotification("Todo deleted", "info");
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      <h3>Todo List</h3>

      {todos.length === 0 ? (
        <p style={{ color: "#999" }}>No todos yet. Add one to get started!</p>
      ) : (
        <>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ marginRight: "10px" }}>Filter:</label>
            <button
              onClick={() => setFilter("all")}
              style={{
                padding: "6px 12px",
                marginRight: "5px",
                backgroundColor: filter === "all" ? "#007bff" : "#e9ecef",
                color: filter === "all" ? "white" : "black",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              All ({todos.length})
            </button>
            <button
              onClick={() => setFilter("active")}
              style={{
                padding: "6px 12px",
                marginRight: "5px",
                backgroundColor: filter === "active" ? "#007bff" : "#e9ecef",
                color: filter === "active" ? "white" : "black",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => setFilter("completed")}
              style={{
                padding: "6px 12px",
                backgroundColor: filter === "completed" ? "#007bff" : "#e9ecef",
                color: filter === "completed" ? "white" : "black",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Completed ({todos.length - activeCount})
            </button>
          </div>

          <div>
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={handleDelete}
                onUpdatePriority={updatePriority}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
