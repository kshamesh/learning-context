import { createContext, useReducer, useCallback, useMemo } from "react";
import type { ReactNode } from "react";

// Step 1: Define types for the todo app
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: Date;
}

// Step 2: Define action types with full typing
export type TodoAction =
  | { type: "ADD_TODO"; payload: Omit<Todo, "id" | "createdAt"> }
  | { type: "TOGGLE_TODO"; payload: string }
  | { type: "DELETE_TODO"; payload: string }
  | {
      type: "UPDATE_PRIORITY";
      payload: { id: string; priority: Todo["priority"] };
    }
  | { type: "CLEAR_COMPLETED" };

// Step 3: Define context type with memoized selectors
export interface TodoContextType {
  todos: Todo[];
  completedCount: number;
  activeCount: number;
  highPriorityCount: number;
  addTodo: (title: string, priority: Todo["priority"]) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updatePriority: (id: string, priority: Todo["priority"]) => void;
  clearCompleted: () => void;
  getTodosByPriority: (priority: Todo["priority"]) => Todo[];
  getCompletionPercentage: () => number;
}

// Step 4: Create the context
export const TodoContext = createContext<TodoContextType | undefined>(
  undefined,
);

// Step 5: Define the reducer function
function todoReducer(state: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "ADD_TODO": {
      return [
        ...state,
        {
          ...action.payload,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date(),
        },
      ];
    }

    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo,
      );

    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);

    case "UPDATE_PRIORITY":
      return state.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, priority: action.payload.priority }
          : todo,
      );

    case "CLEAR_COMPLETED":
      return state.filter((todo) => !todo.completed);

    default:
      return state;
  }
}

// Step 6: Create the provider component with performance optimizations
export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, dispatch] = useReducer(todoReducer, []);

  // ✅ Step 4 Concept 1: Memoized Derived State
  // These calculations are only run when todos changes
  const stats = useMemo(() => {
    const completedCount = todos.filter((t) => t.completed).length;
    const activeCount = todos.length - completedCount;
    const highPriorityCount = todos.filter(
      (t) => t.priority === "high" && !t.completed,
    ).length;

    return { completedCount, activeCount, highPriorityCount };
  }, [todos]);

  // ✅ Step 4 Concept 2: Memoized Selector Functions
  // These functions are memoized to prevent unnecessary recreation
  const getTodosByPriority = useCallback(
    (priority: Todo["priority"]) => {
      return todos.filter((todo) => todo.priority === priority);
    },
    [todos],
  );

  const getCompletionPercentage = useCallback(() => {
    if (todos.length === 0) return 0;
    return Math.round((stats.completedCount / todos.length) * 100);
  }, [todos.length, stats.completedCount]);

  // ✅ Step 4 Concept 3: Memoized Action Creators
  // These prevent unnecessary re-renders of child components
  const addTodo = useCallback((title: string, priority: Todo["priority"]) => {
    dispatch({
      type: "ADD_TODO",
      payload: { title, completed: false, priority },
    });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  }, []);

  const updatePriority = useCallback(
    (id: string, priority: Todo["priority"]) => {
      dispatch({ type: "UPDATE_PRIORITY", payload: { id, priority } });
    },
    [],
  );

  const clearCompleted = useCallback(() => {
    dispatch({ type: "CLEAR_COMPLETED" });
  }, []);

  // ✅ Step 4 Concept 4: Memoized Context Value
  // This prevents unnecessary re-renders even if individual functions change
  const value: TodoContextType = useMemo(
    () => ({
      todos,
      completedCount: stats.completedCount,
      activeCount: stats.activeCount,
      highPriorityCount: stats.highPriorityCount,
      addTodo,
      toggleTodo,
      deleteTodo,
      updatePriority,
      clearCompleted,
      getTodosByPriority,
      getCompletionPercentage,
    }),
    [
      todos,
      stats,
      addTodo,
      toggleTodo,
      deleteTodo,
      updatePriority,
      clearCompleted,
      getTodosByPriority,
      getCompletionPercentage,
    ],
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
