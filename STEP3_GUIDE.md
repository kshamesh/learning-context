# React Context Learning - Step 3: Context + useReducer Pattern

## What You've Learned So Far

✅ **Step 1**: Basic Context (Theme) - Single context for a single concern  
✅ **Step 2**: Multiple Contexts - Managing multiple state domains together  
✅ **Step 3**: Context + useReducer - Complex state management with predictable logic

---

## Step 3: Key Concepts

### 1. **What is useReducer?**

`useReducer` is a hook for managing **complex state logic**. It's similar to Redux but built into React.

Compare `useState` vs `useReducer`:

```tsx
// Simple state → use useState
const [count, setCount] = useState(0);
setCount(count + 1);

// Complex state with many related pieces → use useReducer
const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: "INCREMENT", payload: 1 });
```

### 2. **The Reducer Function**

A reducer is a **pure function** that takes current state and an action, returns new state:

```tsx
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      // Logic: check if item exists, increment or add
      return newState;

    case "REMOVE_ITEM":
      // Logic: filter out the item
      return newState;

    default:
      return state;
  }
}
```

**Why a reducer?**

- ✅ All state logic in one place
- ✅ Predictable transitions (same action = same result)
- ✅ Easy to test (pure function)
- ✅ Great for undo/redo functionality

### 3. **Action Types**

Actions describe **what happened**, not **how** to change state:

```tsx
// Bad: Describing HOW
{ type: 'addItemToCart', payload: { id, name, price, quantity } }

// Good: Describing WHAT
{ type: 'ADD_ITEM', payload: { id, name, price } }
```

### 4. **Derived State**

Some values can be **calculated** from other state instead of stored:

```tsx
// ❌ Don't store these separately
const [itemCount, setItemCount] = useState(0);
const [totalPrice, setTotalPrice] = useState(0);

// ✅ Calculate them from items
const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
const totalPrice = items.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0,
);
```

**Benefit**: No sync issues, always consistent!

### 5. **Action Creators**

Wrap dispatch calls in functions for cleaner code:

```tsx
// Without action creators
dispatch({ type: "ADD_ITEM", payload: item });
dispatch({ type: "REMOVE_ITEM", payload: id });

// With action creators (cleaner!)
addItem(item);
removeItem(id);

// The provider creates these:
const addItem = (item) => {
  dispatch({ type: "ADD_ITEM", payload: item });
};
```

---

## Cart Example Walkthrough

### Adding an Item

```tsx
// User clicks "Add to Cart"
const handleAddProduct = (product) => {
  addItem(product)  // ← Action creator
}

// This dispatches:
dispatch({
  type: 'ADD_ITEM',
  payload: { id: '1', name: 'Laptop', price: 999.99 }
})

// Reducer receives it:
case 'ADD_ITEM': {
  const existingItem = state.find(item => item.id === action.payload.id)

  if (existingItem) {
    // Item exists → increment quantity
    return state.map(item =>
      item.id === action.payload.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  }

  // New item → add with quantity 1
  return [...state, { ...action.payload, quantity: 1 }]
}
```

### Updating Quantity

When quantity reaches 0, the item is automatically removed:

```tsx
case 'UPDATE_QUANTITY': {
  const newQuantity = action.payload.quantity

  if (newQuantity <= 0) {
    // Delete item instead of setting to 0
    return state.filter(item => item.id !== action.payload.id)
  }

  // Update quantity
  return state.map(item =>
    item.id === action.payload.id
      ? { ...item, quantity: newQuantity }
      : item
  )
}
```

---

## Files in Step 3

| File                         | Purpose                             |
| ---------------------------- | ----------------------------------- |
| `CartContext.tsx`            | Context + reducer for cart state    |
| `useCart.ts`                 | Custom hook for cart context        |
| `components/ProductList.tsx` | Displays products, uses `addItem()` |
| `components/CartSummary.tsx` | Shows cart, can update quantities   |

---

## When to Use useReducer

| Scenario                              | Use useState | Use useReducer |
| ------------------------------------- | ------------ | -------------- |
| Single primitive value                | ✅           | ❌             |
| Multiple related values               | ⚠️           | ✅             |
| Complex update logic                  | ❌           | ✅             |
| Need to track action history          | ❌           | ✅             |
| Multiple components update same state | ⚠️           | ✅             |

---

## Best Practices

### ✅ DO:

- Keep reducer logic **pure** (no API calls, no mutations)
- Use **descriptive action types** (ADD_ITEM, not CHANGE)
- Calculate **derived state** outside the reducer
- Use **action creators** to avoid dispatch boilerplate
- **Type your actions** properly (using discriminated unions)

### ❌ DON'T:

- Mutate state directly (`state.push()`, `state[0] = ...`)
- Call side effects inside the reducer
- Use too many action types (can split into multiple reducers)
- Pass entire Redux-like objects unless you really need them

---

## Production Patterns

### Pattern 1: Middleware Pattern

```tsx
// When you need to do something on every action (logging, analytics)
function cartReducer(state, action) {
  console.log("Action:", action.type); // Logging
  // ... reducer logic
}
```

### Pattern 2: Multiple Reducers

```tsx
// For very complex state, use multiple reducers
const [items, itemsDispatch] = useReducer(itemsReducer, []);
const [filter, filterDispatch] = useReducer(filterReducer, {});
```

### Pattern 3: Combining with useCallback

```tsx
// Memoize action creators to prevent unnecessary re-renders
const addItem = useCallback(
  (item) => dispatch({ type: "ADD_ITEM", payload: item }),
  [],
);
```

---

## Next Steps (Step 4)

We'll cover:

- 🚀 Performance optimization (`useMemo`, memoization)
- 🚀 Splitting contexts (Context per feature)
- 🚀 Context composition patterns
- 🚀 Real-world enterprise patterns
