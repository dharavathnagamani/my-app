import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types";

interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const storedCart = localStorage.getItem("cart-items");

const initialState: CartState = {
  items: storedCart ? JSON.parse(storedCart) : [],
};

const updateStorage = (items: CartItem[]) => {
  localStorage.setItem("cart-items", JSON.stringify(items));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const exist = state.items.find((i) => i.id === action.payload.id);
      if (exist) exist.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
      updateStorage(state.items);
    },

    increaseQty(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
      updateStorage(state.items);
    },

    decreaseQty(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      updateStorage(state.items);
    },

    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      updateStorage(state.items);
    },

    clearCart(state) {
      state.items = [];
      localStorage.removeItem("cart-items");
    },
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
