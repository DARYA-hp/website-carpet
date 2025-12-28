import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  cartItems:
    typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("cartItems") || "[]")
    : [],
}
const saveToLocalStorage = (items: any[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("cartItems", JSON.stringify(items));
  }
}
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.cartItems.find(
        (item: any) => item.id === product.id
      )
      if (existing) {
        existing.qty += 1;
      } else {
        state.cartItems.push({
          ...product,
          qty: 1,
        });
      }
      saveToLocalStorage(state.cartItems)
    },
    incrementQty: (state, action) => {
      const item = state.cartItems.find(
        (p: any) => p.id === action.payload
      );
      if (item) item.qty += 1;
      saveToLocalStorage(state.cartItems)
    },
    decrementQty: (state, action) => {
      const item = state.cartItems.find(
        (p: any) => p.id === action.payload
      )
      if (item) {
        if (item.qty === 1) {
          state.cartItems = state.cartItems.filter(
            (p: any) => p.id !== action.payload
          )
        } else {
          item.qty -= 1
        }
      }
      saveToLocalStorage(state.cartItems)
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (p: any) => p.id !== action.payload
      );
      saveToLocalStorage(state.cartItems)
    },
  },
})
export const { addToCart, incrementQty, decrementQty, removeFromCart,} = cartSlice.actions;
export default cartSlice.reducer;
