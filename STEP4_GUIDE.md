# React Context Learning - Step 4: Performance Optimization & Advanced Patterns

## What You've Learned So Far

✅ **Step 1**: Basic Context (Theme) - Single context for a single concern  
✅ **Step 2**: Multiple Contexts - Managing multiple state domains together  
✅ **Step 3**: Context + useReducer - Complex state management with predictable logic  
✅ **Step 4**: Performance Optimization - Making your contexts efficient and scalable

---

## Step 4: Key Concepts

### 1. **The Context Performance Problem**

When context state changes, **all** components using that context re-render, even if they don't use the changed part.

```tsx
// ❌ Without optimization: EVERYTHING re-renders
<ThemeContext.Provider value={contextValue}>
  <Header /> {/* re-renders even if only state changed */}
  <Sidebar /> {/* re-renders unnecessarily */}
  <Content /> {/* re-renders unnecessarily */}
</ThemeContext.Provider>
```

### 2. **Memoization: useMemo**

Memoize **expensive calculations** so they only run when dependencies change.

```tsx
// ❌ Without useMemo: calculated every render
const stats = {
  completedCount: todos.filter((t) => t.completed).length,
  activeCount: todos.length - completedCount,
};

// ✅ With useMemo: only recalculated when todos changes
const stats = useMemo(
  () => ({
    completedCount: todos.filter((t) => t.completed).length,
    activeCount: todos.length - completedCount,
  }),
  [todos],
);
```

**When to use useMemo:**

- ✅ Expensive calculations (filtering, sorting large arrays)
- ✅ Derived state that depends on other values
- ✅ Objects/arrays that are passed as context value
- ❌ Don't use for simple primitives (string, number, boolean)

### 3. **Function Memoization: useCallback**

Memoize **function references** so they don't change between renders.

```tsx
// ❌ Without useCallback: new function every render
const addTodo = (title, priority) => {
  dispatch({ type: "ADD_TODO", payload: { title, priority } });
};

// ✅ With useCallback: same function reference
const addTodo = useCallback(
  (title, priority) => {
    dispatch({ type: "ADD_TODO", payload: { title, priority } });
  },
  [], // dependencies
);
```

**Why does function reference matter?**

- Objects/functions in JavaScript are equal by reference, not value
- `() => {} !== () => {}` (different functions!)
- Child components using the function will re-render if it changes

### 4. **Component Memoization: memo**

Memoize **components** to prevent re-renders when props haven't changed.

```tsx
// Without memo: re-renders every time parent renders
function TodoItem({ todo, onToggle }) {
  return <div onClick={() => onToggle(todo.id)}>{todo.title}</div>;
}

// With memo: only re-renders if props change
const TodoItem = memo(function TodoItem({ todo, onToggle }) {
  return <div onClick={() => onToggle(todo.id)}>{todo.title}</div>;
});
```

**How it works:**

- Compares previous props with new props (shallow equality)
- If props are the same, skips re-render
- Reduces unnecessary renders in large lists

### 5. **Memoized Context Value**

Always memoize the context value object itself!

```tsx
// ❌ Bad: context value is recreated every render
const value = {
  todos,
  addTodo,
  completedCount,
};
return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;

// ✅ Good: memoized context value
const value = useMemo(
  () => ({
    todos,
    addTodo,
    completedCount,
  }),
  [todos, addTodo, completedCount],
);
return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
```

### 6. **Selector Pattern**

Create helper functions to extract specific parts of state.

```tsx
// In TodoContext.tsx
const getTodosByPriority = useCallback(
  (priority) => todos.filter((todo) => todo.priority === priority),
  [todos],
);

// In component
const { getTodosByPriority } = useTodo();
const highPriorityTodos = getTodosByPriority("high");
```

---

## TodoApp Example (Step 4)

### Architecture:

```
TodoForm (add todos, show stats)
  └─ Uses: useTodo(), useNotification()

TodoList (display todos)
  └─ TodoItem (memoized!)
      └─ Uses: onToggle, onDelete props
```

### Performance Optimizations Used:

1. **useMemo for stats calculation**

   ```tsx
   const stats = useMemo(() => {
     const completedCount = todos.filter((t) => t.completed).length;
     const activeCount = todos.length - completedCount;
     // ...
   }, [todos]);
   ```

2. **useCallback for action creators**

   ```tsx
   const addTodo = useCallback(
     (title, priority) => dispatch({ ... }),
     []
   )
   ```

3. **memo for TodoItem and TodoStats components**

   ```tsx
   const TodoItem = memo(function TodoItem({ todo, onToggle, onDelete }) {
     // only re-renders if props change
   });
   ```

4. **Memoized context value**
   ```tsx
   const value = useMemo(
     () => ({ todos, completedCount, addTodo, ... }),
     [todos, completedCount, addTodo, ...]
   )
   ```

---

## Files in Step 4

| File                      | Purpose                      | Optimizations                        |
| ------------------------- | ---------------------------- | ------------------------------------ |
| `TodoContext.tsx`         | Todo state with useReducer   | useMemo, useCallback, memoized value |
| `useTodo.ts`              | Custom hook for todo context | N/A                                  |
| `components/TodoForm.tsx` | Add todos, show stats        | useCallback for handlers             |
| `components/TodoList.tsx` | List todos with filtering    | memo(TodoItem)                       |

---

## Performance Comparison

### Before Optimization:

```
Component Renders:
Parent: 1 (initial)
Child1: 1 (initial)
Child2: 1 (initial)

State Change:
Parent: 2 (state changed)
Child1: 2 (parent re-rendered)
Child2: 2 (parent re-rendered)
Total Renders: 5
```

### After Optimization:

```
Component Renders:
Parent: 1 (initial)
Child1: 1 (initial)
Child2: 1 (initial)

State Change:
Parent: 2 (state changed)
Child1: 1 (props didn't change, memo prevents re-render)
Child2: 1 (props didn't change, memo prevents re-render)
Total Renders: 3 (33% fewer!)
```

---

## When to Optimize

❌ **Don't over-optimize:**

- Simple components (< 5 props)
- Primitive values (string, number)
- Fast calculations

✅ **Do optimize when:**

- Large lists (100+ items)
- Expensive calculations (filtering, sorting)
- Deeply nested component trees
- Multiple contexts causing cascading updates

---

## Advanced Pattern: Context Splitting

For large apps, split contexts by **change frequency**:

```tsx
// Contexts that change rarely
<ThemeProvider>
  <UserProvider>
    {/* Contexts that change often */}
    <CartProvider>
      <FilterProvider>
        <App />
      </FilterProvider>
    </CartProvider>
  </UserProvider>
</ThemeProvider>
```

**Why?**

- When CartProvider updates, ThemeProvider doesn't re-render
- Components only subscribe to contexts they use
- Better performance in large apps

---

## Testing Performance

### Using React DevTools Profiler:

1. Open React DevTools → Profiler tab
2. Click "Record" button
3. Interact with your app
4. Check which components re-rendered
5. Optimize ones that shouldn't have

### Code Example:

```tsx
// Add logging to see renders
function MyComponent() {
  console.log("MyComponent rendered");
  return <div>...</div>;
}
```

---

## Best Practices Summary

✅ **DO:**

- Use `useMemo` for expensive calculations
- Use `useCallback` for function props
- Use `memo` for list items
- Memoize context value objects
- Split contexts by change frequency
- Test performance with React DevTools

❌ **DON'T:**

- Optimize prematurely (measure first!)
- Over-memoize simple values
- Forget to include dependencies in useMemo/useCallback
- Create new objects/functions in JSX

---

## Next Steps (Step 5 - Final)

We'll cover:

- 🎓 Custom hooks composition
- 🎓 Context with localStorage persistence
- 🎓 Testing contexts
- 🎓 Production-ready patterns
- 🎓 Common pitfalls and how to avoid them
