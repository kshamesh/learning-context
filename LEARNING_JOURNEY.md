# React Context: Complete Learning Journey

## Overview

This learning journey covers everything you need to know about **React Context API** - from basics to advanced production patterns.

---

## The Steps

### 📘 Step 1: Basic Context

**Concept**: Single context for a single concern  
**Example**: Theme context (light/dark mode)  
**Key Learning**:

- `createContext()` - Creates a context
- `Provider` - Wraps components to provide context
- `useContext()` - Accesses context in components
- Custom hooks - Safer, cleaner API

**Files**:

- `ThemeContext.tsx` - Context definition
- `useTheme.ts` - Custom hook
- `components/ThemeDisplay.tsx` - Reads theme
- `components/ThemeToggleButton.tsx` - Changes theme

---

### 📗 Step 2: Multiple Contexts

**Concept**: Managing multiple concerns together  
**Example**: Auth + Notifications contexts  
**Key Learning**:

- Provider composition - Nesting multiple providers
- Context interaction - Contexts can trigger each other
- Separation of concerns - Each context handles one thing
- Complex state - More than just primitives

**Files**:

- `AuthContext.tsx` - User login/logout state
- `NotificationContext.tsx` - Toast notifications
- `useAuth.ts` & `useNotification.ts` - Custom hooks
- `components/LoginForm.tsx` - Uses both contexts
- `components/NotificationCenter.tsx` - Displays notifications

---

### 📕 Step 3: Context + useReducer

**Concept**: Complex state management with predictable logic  
**Example**: Shopping cart with inventory management  
**Key Learning**:

- `useReducer()` - For complex state transitions
- Reducer function - Pure function for state updates
- Action types - Descriptive action definitions
- Derived state - Calculated values instead of stored
- Action creators - Functions to dispatch actions

**Files**:

- `CartContext.tsx` - Reducer-based cart state
- `useCart.ts` - Custom hook
- `components/ProductList.tsx` - Add items
- `components/CartSummary.tsx` - Manage cart

---

### 📙 Step 4: Performance Optimization

**Concept**: Making contexts efficient for large apps  
**Example**: Todo app with performance best practices  
**Key Learning**:

- `useMemo()` - Memoize expensive calculations
- `useCallback()` - Memoize function references
- `memo()` - Prevent unnecessary component re-renders
- Context value memoization - Prevent cascading updates
- Selector pattern - Extract specific state pieces

**Files**:

- `TodoContext.tsx` - Optimized reducer context
- `useTodo.ts` - Custom hook
- `components/TodoForm.tsx` - Add todos, show stats
- `components/TodoList.tsx` - List with memo(TodoItem)

---

## Key Concepts Comparison

| Concept         | When                   | How               | Why                          |
| --------------- | ---------------------- | ----------------- | ---------------------------- |
| **useState**    | Simple state           | Direct updates    | Easy for simple cases        |
| **useReducer**  | Complex state          | Dispatch actions  | Predictable, testable        |
| **useContext**  | Global state           | Provider pattern  | Share data without props     |
| **useMemo**     | Expensive calcs        | Memoize values    | Performance optimization     |
| **useCallback** | Function props         | Memoize functions | Prevent re-renders           |
| **memo**        | Component optimization | Wrap component    | Skip re-render if props same |

---

## Architecture Patterns

### Pattern 1: Single Context (Step 1)

```
App
└─ ThemeProvider
   └─ Components using useTheme()
```

### Pattern 2: Multiple Contexts (Step 2)

```
App
├─ ThemeProvider
├─ AuthProvider
└─ NotificationProvider
   └─ Components using multiple hooks
```

### Pattern 3: Reducer Pattern (Step 3)

```
App
└─ CartProvider (useReducer for complex state)
   └─ CartContext
      └─ Components dispatching actions
```

### Pattern 4: Optimized Pattern (Step 4)

```
App
└─ TodoProvider (useReducer + useMemo + useCallback)
   ├─ TodoContext (memoized value)
   └─ Components (with memo())
      └─ memo(TodoItem) - Only re-renders if props change
```

---

## Common Patterns Used

### Provider + Hook Pattern (All Steps)

```tsx
// 1. Create context
export const MyContext = createContext<Type | undefined>(undefined);

// 2. Create provider
export function MyProvider({ children }) {
  // ... state logic
  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}

// 3. Create custom hook
export function useMyContext() {
  const context = useContext(MyContext);
  if (context === undefined) throw new Error("Use within provider");
  return context;
}
```

### Derived State (Steps 2, 3, 4)

```tsx
// Instead of storing these:
const [count, setCount] = useState(0);
const [isZero, setIsZero] = useState(false);

// Calculate them:
const isZero = count === 0;
const total = items.reduce((sum, item) => sum + item.value, 0);
```

### Action Creators (Steps 3, 4)

```tsx
// Instead of:
dispatch({ type: "ADD", payload: item });

// Provide function:
const addItem = (item) => dispatch({ type: "ADD", payload: item });
return <MyContext.Provider value={{ addItem }} />;
```

### Memoization (Step 4)

```tsx
// Value
const value = useMemo(() => ({ state, actions }), [state])

// Functions
const handleClick = useCallback(() => { ... }, [deps])

// Components
const Item = memo(function Item(props) { ... })
```

---

## Decision Tree: What Should You Use?

```
Is this component-specific state?
├─ YES → useState (local state)
└─ NO → Continue...

Do multiple components need this state?
├─ NO → useState (still local)
└─ YES → Continue...

Is this entire app's global state?
├─ NO → Context API (medium scale)
└─ YES → Consider Redux/Zustand (large scale)

Is the state logic complex?
├─ NO → useState in provider
└─ YES → useReducer in provider

Do you have performance concerns?
├─ NO → Use basic context
└─ YES → Add useMemo/useCallback/memo
```

---

## Performance Checklist

- [ ] Context value is memoized with `useMemo`
- [ ] Action creators are wrapped with `useCallback`
- [ ] Child components are wrapped with `memo`
- [ ] Unnecessary dependencies removed from dependency arrays
- [ ] Complex calculations are memoized
- [ ] Context is split by change frequency (for large apps)
- [ ] React DevTools Profiler shows acceptable re-renders

---

## Common Mistakes & Solutions

### ❌ Forgetting Provider

```tsx
// This throws error!
function MyComponent() {
  const { state } = useMyContext();
}

// Fix: Wrap with provider
<MyProvider>
  <MyComponent />
</MyProvider>;
```

### ❌ Creating New Objects in Value

```tsx
// ❌ Bad: new object every render
const value = { todos, addTodo: () => { ... } }
return <Provider value={value} />

// ✅ Good: memoized
const value = useMemo(() => ({
  todos, addTodo: () => { ... }
}), [todos])
```

### ❌ Missing Dependencies

```tsx
// ❌ Bad: empty deps when function uses state
const addTodo = useCallback(() => {
  setTodos([...todos, newTodo]);
}, []); // Missing 'todos'!

// ✅ Good: include all used values
const addTodo = useCallback(() => {
  setTodos([...todos, newTodo]);
}, [todos]);
```

### ❌ Over-Optimization

```tsx
// ❌ Unnecessary: simple value doesn't need memo
const theme = useMemo(() => "light", []);

// ✅ Simple values don't need memoization
const theme = "light";
```

---

## Real-World Applications

### E-Commerce

- **Theme Context** - Light/dark mode
- **Auth Context** - User login/session
- **Cart Context** - Shopping cart (useReducer)
- **Notification Context** - Toast messages

### Dashboard App

- **Auth Context** - User & permissions
- **Data Context** - API data (useReducer)
- **Filter Context** - Applied filters
- **Notification Context** - User feedback

### Collaborative Editor

- **Auth Context** - User info
- **Document Context** - Document content (useReducer)
- **Presence Context** - Who's online
- **Notification Context** - Real-time updates

---

## When to Go Beyond Context API

Consider other solutions when:

- **Complex global state** → Use Redux, Zustand, or Jotai
- **Time-travel debugging** → Use Redux with DevTools
- **Middleware/plugins** → Use Redux
- **Server state** → Use React Query or SWR
- **Form state** → Use React Hook Form

---

## Learning Resources

### Official React Docs

- [Context API](https://react.dev/reference/react/useContext)
- [useReducer](https://react.dev/reference/react/useReducer)
- [useMemo](https://react.dev/reference/react/useMemo)
- [useCallback](https://react.dev/reference/react/useCallback)

### Guides in This Project

- `STEP1_GUIDE.md` - Basic Context
- `STEP2_GUIDE.md` - Multiple Contexts
- `STEP3_GUIDE.md` - useReducer Pattern
- `STEP4_GUIDE.md` - Performance Optimization
- `QUICK_REFERENCE.md` - Code snippets & patterns

---

## Next Steps for Learning

1. ✅ Complete Step 1-4 examples
2. Try creating your own contexts
3. Build a small project using all patterns
4. Measure performance with React DevTools
5. Explore advanced patterns (splitting, composition)
6. Consider state management libraries for complex apps

---

## Summary

| Step | Focus       | Pattern                  | Use Case            |
| ---- | ----------- | ------------------------ | ------------------- |
| 1    | Basics      | useState + Provider      | Single concern      |
| 2    | Composition | Multiple Contexts        | Multiple concerns   |
| 3    | Logic       | useReducer               | Complex state       |
| 4    | Performance | useMemo/useCallback/memo | Optimized rendering |

**Master Context API and you'll be prepared for any React state management challenge!** 🚀
