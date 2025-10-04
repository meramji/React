import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const Fetchdata = createAsyncThunk("coin/fetch", async (args, thunkAPI) => {
  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${args}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const Slice1 = createSlice({
  name: "Slice1",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(Fetchdata.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(Fetchdata.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(Fetchdata.rejected),
      (state, action) => {
        state.error = action.payload;
        state.loading = false;
      };
  },
});

export default Slice1.reducer;
export {Fetchdata};
