import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const CART_STORAGE_KEY = "orvexa-cart";

const loadCart = () => {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const items = savedCart ? JSON.parse(savedCart) : [];
    return Array.isArray(items) ? { cart: { items } } : undefined;
  } catch (error) {
    console.error("Could not restore the saved cart:", error);
    localStorage.removeItem(CART_STORAGE_KEY);
    return undefined;
  }
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: loadCart(),
});

store.subscribe(() => {
  const { items } = store.getState().cart;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
});

export default store;
