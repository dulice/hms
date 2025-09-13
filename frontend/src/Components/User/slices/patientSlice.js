import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  list: [],
  isLoading: false,
  error: "",
};
export const getpatient = createAsyncThunk("getacrt", async () => {
  try {
    const response = await axios.get("http://localhost:8080/patient", {
      headers: {
        authorization: localStorage.getItem("jwt"),
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
});
export const getPatients = createSlice({
  name: "getCart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getpatient.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getpatient.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload; // Store user data after login
      })
      .addCase(getpatient.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload; // Store error message on failure
      });
  },
});

export default getPatients.reducer;
