import { createSlice, type PayloadAction, } from "@reduxjs/toolkit";
import type { Product } from "../types";


interface ProductState {
  items: Product[];
  filtered: Product[];
  searchQuery: string;
  category: string | null;
}

const initialState: ProductState = {
  items: [],
  filtered: [],
  searchQuery: "",
  category: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.items = action.payload;
      state.filtered = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.filtered = state.items.filter((p) =>
        p.name.toLowerCase().includes(action.payload.toLowerCase())
      );
    },
    setCategory(state, action: PayloadAction<string | null>) {
      state.category = action.payload;
      if (!action.payload) {
        state.filtered = state.items;
      } else {
        state.filtered = state.items.filter(
          (p) => p.category === action.payload
        );
      }
    },
  },
});

export const { setProducts, setSearchQuery, setCategory } = productSlice.actions;
export default productSlice.reducer;
