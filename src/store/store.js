import { configureStore, createSlice } from "@reduxjs/toolkit";

// ── Nav Slice ───────────────────────────────────────────────────
const navSlice = createSlice({
  name: "nav",
  initialState: { menuOpen: false, activeLink: "Namkeen", searchQuery: "" },
  reducers: {
    toggleMenu(state) { state.menuOpen = !state.menuOpen; },
    closeMenu(state) { state.menuOpen = false; },
    setActiveLink(state, action) { state.activeLink = action.payload; },
    setSearchQuery(state, action) { state.searchQuery = action.payload; },
  },
});

// ── Cart Slice ──────────────────────────────────────────────────
const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], total: 0 },
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
      state.total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      state.total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    },
  },
});

export const { toggleMenu, closeMenu, setActiveLink, setSearchQuery } = navSlice.actions;
export const { addToCart, removeFromCart } = cartSlice.actions;

const store = configureStore({
  reducer: {
    nav: navSlice.reducer,
    cart: cartSlice.reducer,
  },
});

export default store;
