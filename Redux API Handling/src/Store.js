import { configureStore } from "@reduxjs/toolkit";
import Slice1Reducer from "./Slicer1";

const Stores = configureStore({
  reducer: {
    Slice1: Slice1Reducer,
  },
});

export default Stores;
