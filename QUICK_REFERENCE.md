# React Context Quick Reference Guide

## Basic Pattern

### 1. Create Context

```tsx
import { createContext } from "react";

interface MyContextType {
  state: any;
  actions: any;
}

export const MyContext = createContext<MyContextType | undefined>(undefined);
```

### 2. Create Provider

```tsx
export function MyProvider({ children }) {
  const [state, setState] = useState(initialState);

  const value: MyContextType = {
    state,
    // ... actions
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}
```

### 3. Create Custom Hook

```tsx
export function useMyContext() {
  const context = useContext(MyContext);
  if (context === undefined) {
    throw new Error("useMyContext must be used within MyProvider");
  }
  return context;
}
```

### 4. Use in Components

```tsx
function MyComponent() {
  const { state, action } = useMyContext();
  return <button onClick={() => action()}>Click me</button>;
}
```

### 5. Wrap App with Provider

```tsx
function App() {
  return (
    <MyProvider>
      <MyComponent />
    </MyProvider>
  );
}
```

---

## useReducer Pattern

### Reducer Function

```tsx
type Action =
  | { type: "ADD"; payload: number }
  | { type: "REMOVE"; payload: string };

function reducer(state: State[], action: Action): State[] {
  switch (action.type) {
    case "ADD":
      return [...state, newItem];
    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);
    default:
      return state;
  }
}
```

### In Provider

```tsx
export function MyProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addItem = (item) => {
    dispatch({ type: "ADD", payload: item });
  };

  return (
    <MyContext.Provider value={{ state, addItem }}>
      {children}
    </MyContext.Provider>
  );
}
```

---

## Composition Patterns

### Multiple Providers

```tsx
function App() {
  return (
    <Provider1>
      <Provider2>
        <Provider3>
          <App />
        </Provider3>
      </Provider2>
    </Provider1>
  );
}
```

### Using Multiple Contexts in One Component

```tsx
function MyComponent() {
  const { state: state1 } = useContext1();
  const { state: state2 } = useContext2();

  return (
    <div>
      {state1} + {state2}
    </div>
  );
}
```

---

## Common Patterns

### Derived State

```tsx
// Calculate from primary state
const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

const value = { items, itemCount, totalPrice, ... }
```

### Action Creators

```tsx
const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item })
const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id })

return <MyContext.Provider value={{ ..., addItem, removeItem }} />
```

### Conditional Logic in Components

```tsx
function MyComponent() {
  const { state, isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <p>Please log in</p>;
  }

  return <p>Welcome, {state.user.name}</p>;
}
```

---

## Performance Tips

### 1. Split Contexts by Frequency

```tsx
// Separate contexts by how often they change
<StateProvider>
  {" "}
  {/* Changes rarely */}
  <FilterProvider>
    {" "}
    {/* Changes often */}
    <App />
  </FilterProvider>
</StateProvider>
```

### 2. Memoize Context Value

```tsx
import { useMemo } from "react";

function MyProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}
```

### 3. Memoize Components

```tsx
import { memo } from "react";

export default memo(function MyComponent() {
  // Only re-renders if props change
  return <div>...</div>;
});
```

---

## Common Mistakes

❌ **Don't mutate state directly**

```tsx
// Bad
state.items.push(newItem);

// Good
return [...state.items, newItem];
```

❌ **Don't call hooks conditionally**

```tsx
// Bad
if (condition) {
  const { state } = useContext();
}

// Good
const { state } = useContext();
if (condition) {
  // use state
}
```

❌ **Don't forget error handling**

```tsx
// Bad
export function useMyContext() {
  return useContext(MyContext);
}

// Good
export function useMyContext() {
  const context = useContext(MyContext);
  if (context === undefined) {
    throw new Error("useMyContext must be used within MyProvider");
  }
  return context;
}
```

---

## Testing Tips

### Mock Context

```tsx
const mockValue = {
  state: { /* ... */ },
  addItem: jest.fn(),
}

<MyContext.Provider value={mockValue}>
  <MyComponent />
</MyContext.Provider>
```

### Test Custom Hook

```tsx
import { renderHook } from "@testing-library/react";

const { result } = renderHook(() => useMyContext(), {
  wrapper: MyProvider,
});

expect(result.current.state).toBeDefined();
```

---

## Resources

- [React Context API Docs](https://react.dev/reference/react/createContext)
- [useReducer Hook](https://react.dev/reference/react/useReducer)
- [useContext Hook](https://react.dev/reference/react/useContext)
