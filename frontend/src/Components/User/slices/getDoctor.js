import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  doctor: [],
  isLoading: false,
  error: "",
};

// Define async thunk to fetch doctor data
export const getdoctor = createAsyncThunk("getdoctor", async () => {
  const res = await fetch("http://localhost:8080/public/doctor");
  const data = await res.json();
  return data;
});

// Create slice with builder notation for extraReducers
export const getDoctor = createSlice({
  name: "getDoctor",
  initialState,
  reducers: {}, // No reducers here for now
  extraReducers: (builder) => {
    builder
      .addCase(getdoctor.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getdoctor.fulfilled, (state, action) => {
        state.isLoading = false;
        state.doctor = action.payload;
      })
      .addCase(getdoctor.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default getDoctor.reducer;
