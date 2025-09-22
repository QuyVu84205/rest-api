import { createSlice, createSelector } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    /** @type {{id:string,name:string,price:number,qty:number}[]} */
    items: [],
  },
  reducers: {
    hydrate(state, action) {
      if (action.payload && Array.isArray(action.payload.items)) {
        state.items = action.payload.items;
      }
    },
    add(state, action) {
      const { id, name, price } = action.payload;
      const found = state.items.find((it) => it.id === id);
      if (found) found.qty += 1;
      else state.items.push({ id, name, price, qty: 1 });
    },
    inc(state, action) {
      const it = state.items.find((x) => x.id === action.payload);
      if (it) it.qty += 1;
    },
    dec(state, action) {
      const it = state.items.find((x) => x.id === action.payload);
      if (it) {
        it.qty -= 1;
        if (it.qty <= 0) state.items = state.items.filter((x) => x.id !== action.payload);
      }
    },
    remove(state, action) {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const actions = cartSlice.actions;
export default cartSlice.reducer;

// selectors
export const selectItems = (state) => state.cart.items;
export const selectCount = createSelector([selectItems], (items) =>
  items.reduce((s, it) => s + it.qty, 0)
);
export const selectSubtotal = createSelector([selectItems], (items) =>
  items.reduce((s, it) => s + it.qty * it.price, 0)
);
