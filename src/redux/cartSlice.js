import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {} // { [id]: { id, name, price, thumbnail, qty } }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      if (state.items[p.id]) {
        state.items[p.id].qty += 1;
      } else {
        state.items[p.id] = { ...p, qty: 1 };
      }
    },
    increaseQty(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decreaseQty(state, action) {
      const id = action.payload;
      if (!state.items[id]) return;
      state.items[id].qty -= 1;
      if (state.items[id].qty <= 0) delete state.items[id];
    },
    deleteItem(state, action) {
      const id = action.payload;
      delete state.items[id];
    },
    clearCart(state) { state.items = {}; }
  }
});

export const { addToCart, increaseQty, decreaseQty, deleteItem, clearCart } = cartSlice.actions;

// Selectors
export const selectCartItemsArray = (state) => Object.values(state.cart.items);
export const selectTotalCount = (state) =>
  Object.values(state.cart.items).reduce((s, it) => s + it.qty, 0);
export const selectTotalPrice = (state) =>
  Object.values(state.cart.items).reduce((s, it) => s + it.qty * it.price, 0);

export default cartSlice.reducer;
