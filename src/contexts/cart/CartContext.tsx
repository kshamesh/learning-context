import { createContext, useReducer } from "react";
import type { ReactNode } from "react";

// Step 1: Define types for cart items
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

// Step 2: Define action types
export type CartAction =
  | { type: "ADD_ITEM"; payload: Omit<CartItem, "quantity"> }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" };

// Step 3: Define context type with derived state
export interface CartContextType {
  items: CartItem[];
  itemCount: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

// Step 4: Create the context
export const CartContext = createContext<CartContextType | undefined>(
  undefined,
);

// Step 5: Define the reducer function
// This is where the complex logic lives!
function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD_ITEM": {
      // Check if item already exists
      const existingItem = state.find((item) => item.id === action.payload.id);

      if (existingItem) {
        // If it exists, increase quantity
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      // Otherwise, add new item with quantity 1
      return [...state, { ...action.payload, quantity: 1 }];
    }

    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.payload);

    case "UPDATE_QUANTITY": {
      const newQuantity = action.payload.quantity;

      // If quantity is 0 or less, remove the item
      if (newQuantity <= 0) {
        return state.filter((item) => item.id !== action.payload.id);
      }

      // Otherwise, update the quantity
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: newQuantity }
          : item,
      );
    }

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

// Step 6: Create the provider component
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  // Calculate derived state (these don't need to be in the reducer)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Create action creators for cleaner dispatch calls
  const addItem = (item: Omit<CartItem, "quantity">) => {
    dispatch({ type: "ADD_ITEM", payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const value: CartContextType = {
    items,
    itemCount,
    totalPrice,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
