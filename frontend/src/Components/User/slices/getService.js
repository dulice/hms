import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  service: [],
  isLoading: false,
  error: "",
};

// Define async thunk to fetch service data
export const getservice = createAsyncThunk("getService", async () => {
  const res = await fetch("http://localhost:8080/public/service");
  const data = await res.json();
  return data;
});

// Create slice with builder callback notation for extraReducers
export const getService = createSlice({
  name: "getService", // Update the name to match your slice's purpose
  initialState,
  reducers: {}, // No reducers here for now
  extraReducers: (builder) => {
    builder
      .addCase(getservice.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getservice.fulfilled, (state, action) => {
        state.isLoading = false;
        state.service = action.payload;
      })
      .addCase(getservice.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default getService.reducer;
