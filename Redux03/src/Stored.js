import { configureStore } from "@reduxjs/toolkit";
import  CartReducers from "./Slice2";

const stores = configureStore({
  reducer: {
    Slice2: CartReducers,
  },
});

export default stores;