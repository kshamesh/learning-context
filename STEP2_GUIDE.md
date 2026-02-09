# React Context Learning - Step 2: Multiple Contexts & Complex State

## What You've Learned So Far

✅ **Step 1**: Basic Context (Theme) - Single context for a single concern
✅ **Step 2**: Multiple Contexts - Managing multiple state domains together

---

## Step 2: Key Concepts

### 1. **Multiple Independent Contexts**

When your app needs multiple pieces of state (auth, theme, notifications, etc.), create separate contexts for each concern:

```tsx
// Separate concerns = separate contexts
ThemeContext → manages theme
AuthContext → manages authentication
NotificationContext → manages notifications
```

**Why?** This follows the **Single Responsibility Principle** - each context handles one thing well.

### 2. **Composing Multiple Providers**

You wrap your app with multiple providers in a nested structure:

```tsx
<ThemeProvider>
  <AuthProvider>
    <NotificationProvider>
      <App />
    </NotificationProvider>
  </AuthProvider>
</ThemeProvider>
```

**Benefit**: All child components have access to all contexts!

### 3. **Context Interaction**

Contexts can communicate! Look at `LoginForm.tsx`:

```tsx
const { isLoggedIn, user, login, logout } = useAuth()
const { addNotification } = useNotification()

// When user logs in, we notify them!
const handleLogin = (e) => {
  login(name, email)
  addNotification(`Welcome, ${name}!`, "success") // ← Using 2 contexts
}
```

### 4. **Notification Auto-Cleanup**

The NotificationContext uses `setTimeout` to auto-dismiss notifications:

```tsx
const addNotification = useCallback((message, type) => {
  const notification = { id, message, type }
  setNotifications(prev => [...prev, notification])

  // Auto-remove after 3 seconds
  setTimeout(() => {
    removeNotification(id)
  }, 3000)
}, [])
```

---

## Files in Step 2

| File | Purpose |
|------|---------|
| `AuthContext.tsx` | Auth state & logic (login/logout) |
| `NotificationContext.tsx` | Notification management |
| `useAuth.ts` | Custom hook for auth context |
| `useNotification.ts` | Custom hook for notification context |
| `components/LoginForm.tsx` | Form that uses both Auth & Notification contexts |
| `components/NotificationCenter.tsx` | Displays notifications in top-right corner |

---

## How to Use These Contexts

### In any component:

```tsx
import { useAuth } from '../useAuth'
import { useNotification } from '../useNotification'

export function MyComponent() {
  const { user, isLoggedIn } = useAuth()
  const { addNotification } = useNotification()

  // Now you can use auth and notifications!
  if (!isLoggedIn) {
    return <p>Please log in</p>
  }

  return <p>Welcome, {user.name}!</p>
}
```

---

## When to Create a New Context

Ask yourself:
- ❓ Is this a separate concern? (auth, theme, notifications, etc.)
- ❓ Will multiple components need this state?
- ❓ Is this global app state (not component-specific)?

If **all three are YES**, create a context!

---

## Common Pattern: Provider + Custom Hook

Always follow this pattern:

```tsx
// 1. Create context
export const MyContext = createContext<MyType | undefined>(undefined)

// 2. Create provider
export function MyProvider({ children }) {
  // ... state & logic
  return <MyContext.Provider value={value}>{children}</MyContext.Provider>
}

// 3. Create custom hook
export function useMyContext() {
  const context = useContext(MyContext)
  if (context === undefined) throw new Error("Must use provider")
  return context
}
```

This pattern is **safer** and **easier to use** than importing and using context directly.

---

## Next Steps (Step 3)

We'll introduce:
- ✨ `useReducer` - for more complex state logic
- ✨ Combining Context + Reducer for powerful state management
- ✨ Real-world patterns used in production apps
