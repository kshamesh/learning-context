# React Context Learning Project - Complete Guide

A comprehensive learning project demonstrating React Context API from basics to advanced patterns with a professional folder structure.

---

## 📚 Learning Path

This project covers **4 progressive steps** to master React Context:

### Step 1: Basic Context

- Creating a simple context
- Provider pattern
- Using useContext hook
- Custom hook creation
- **Example:** Theme (light/dark mode)

### Step 2: Multiple Contexts

- Composing multiple providers
- Context interaction
- Separation of concerns
- Complex state management
- **Examples:** Auth + Notifications

### Step 3: Context + useReducer

- Reducer pattern for complex logic
- Action types and creators
- Derived state
- Predictable state updates
- **Example:** Shopping cart with inventory

### Step 4: Performance Optimization

- `useMemo` for expensive calculations
- `useCallback` for function memoization
- `memo()` for component optimization
- Context value memoization
- **Example:** Todo app with optimization

---

## 📁 Project Structure

```
learning-context/
├── src/
│   ├── contexts/                    ← All context logic
│   │   ├── theme/
│   │   ├── auth/
│   │   ├── notifications/
│   │   ├── cart/
│   │   ├── todo/
│   │   └── index.ts                 ← Central export
│   │
│   ├── components/                  ← All components by feature
│   │   ├── theme/
│   │   ├── auth/
│   │   ├── notifications/
│   │   ├── cart/
│   │   ├── todo/
│   │   └── index.ts
│   │
│   ├── App.tsx                      ← Main app with all providers
│   └── main.tsx
│
├── STEP1_GUIDE.md
├── STEP2_GUIDE.md
├── STEP3_GUIDE.md
├── STEP4_GUIDE.md
├── QUICK_REFERENCE.md
├── LEARNING_JOURNEY.md
├── FOLDER_STRUCTURE_GUIDE.md
└── package.json
```

---

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## 📖 Learning Guides

Each step has a detailed guide:

| Guide                            | Focus              | Key Concepts                                            |
| -------------------------------- | ------------------ | ------------------------------------------------------- |
| [STEP1_GUIDE.md](STEP1_GUIDE.md) | Basic Context      | `createContext`, `Provider`, `useContext`, custom hooks |
| [STEP2_GUIDE.md](STEP2_GUIDE.md) | Multiple Contexts  | Provider composition, context interaction               |
| [STEP3_GUIDE.md](STEP3_GUIDE.md) | useReducer Pattern | Reducers, actions, action creators                      |
| [STEP4_GUIDE.md](STEP4_GUIDE.md) | Performance        | `useMemo`, `useCallback`, `memo()`                      |

---

## 🎯 Key Concepts

### Context Pattern

```tsx
// 1. Create context
export const MyContext = createContext<Type | undefined>(undefined);

// 2. Create provider with state logic
export function MyProvider({ children }) {
  const [state, setState] = useState(initial);
  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  );
}

// 3. Create custom hook for safe access
export function useMyContext() {
  const context = useContext(MyContext);
  if (!context) throw new Error("Must use within provider");
  return context;
}
```

### Multiple Providers

```tsx
<ThemeProvider>
  <AuthProvider>
    <NotificationProvider>
      <CartProvider>
        <TodoProvider>
          <App />
        </TodoProvider>
      </CartProvider>
    </NotificationProvider>
  </AuthProvider>
</ThemeProvider>
```

---

## 💡 Features by Step

### Step 1: Theme Context

- Light/dark theme toggle
- Components auto-update

### Step 2: Auth + Notifications

- User login/logout
- Toast notifications with auto-dismiss

### Step 3: Shopping Cart

- Add/remove items
- Update quantities
- Calculate totals

### Step 4: Todo App (Optimized)

- Add/delete/complete todos
- Priority levels
- Real-time statistics
- Optimized rendering

---

## 🎓 What You'll Learn

✅ Context API fundamentals  
✅ Provider pattern and best practices  
✅ Multiple contexts composition  
✅ useReducer for complex state  
✅ Performance optimization (useMemo, useCallback, memo)  
✅ Professional folder structure  
✅ Type-safe context patterns  
✅ Custom hooks for context

---

## 📚 Resources

- [STEP1_GUIDE.md](STEP1_GUIDE.md) - Basic Context detailed walkthrough
- [STEP2_GUIDE.md](STEP2_GUIDE.md) - Multiple Contexts explained
- [STEP3_GUIDE.md](STEP3_GUIDE.md) - useReducer pattern deep dive
- [STEP4_GUIDE.md](STEP4_GUIDE.md) - Performance optimization guide
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Code patterns cheatsheet
- [LEARNING_JOURNEY.md](LEARNING_JOURNEY.md) - Complete conceptual overview
- [FOLDER_STRUCTURE_GUIDE.md](FOLDER_STRUCTURE_GUIDE.md) - Architecture explanation

---

## 🔧 Technology Stack

- React 19.2.0
- TypeScript 5.9
- Vite
- ESLint

---

## 🎉 Next Steps

1. Read [STEP1_GUIDE.md](STEP1_GUIDE.md) for basics
2. Run `npm run dev` to see the app
3. Experiment with the code
4. Progress through each step
5. Build your own contexts!

---

**Master React Context from basics to production patterns!** 🚀
