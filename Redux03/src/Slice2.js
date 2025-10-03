import { createSlice } from "@reduxjs/toolkit";

const FoodSlicer = createSlice({
  name: "Slice2",
  initialState: { count: 0 },
  reducers: {
    additems: (state) => {
      state.count++;
    },
    removeitems: (state) => {
      state.count--;
    },
  },
});

export default FoodSlicer.reducer;
export const { additems, removeitems } = FoodSlicer.actions;