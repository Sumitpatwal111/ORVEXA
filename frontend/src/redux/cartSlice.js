import {createSlice} from "@reduxjs/toolkit";

const initialState = {
  items: [],
};  


const cartSlice = createSlice({
  name: "cart",
  initialState, 
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const productId = product.id || product._id || product.productId;
      const existingItem = state.items.find((item) => (item.id || item._id || item.productId) === productId);
      if (existingItem) {
        existingItem.quantity = (Number(existingItem.quantity) || 1) + 1;
      } else {
        state.items.push({ ...product, id: productId, quantity: Number(product.quantity || product.Quantity) || 1 });
      }
    },
    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => (item.id || item._id || item.productId) !== productId);
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;

      const existingItem = state.items.find((item) => (item.id || item._id || item.productId) === productId);
      if (existingItem && Number.isFinite(Number(quantity)) && Number(quantity) >= 1) {
        existingItem.quantity = Number(quantity);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});


export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
