import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface ProductsState {
  category: string;
  priceRange: string;
  search: string;
}
const initialState: ProductsState = {
  category: "all",
  priceRange: "all",
  search: "",
}
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<string>) => {
      state.priceRange = action.payload;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
  },
})
export const { setCategory, setPriceRange, setSearch } = productsSlice.actions;
export default productsSlice.reducer;
