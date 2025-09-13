import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const TOKEN_EXPIRATION_TIME = 5 * 60 * 60 * 1000; // 5 hours in milliseconds

// Async thunk action to handle login
export const loginAsync = createAsyncThunk(
  "login/loginAsync",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/signin",
        credentials
      );
      console.log(response);

      if (response.data.token !== undefined) {
        const expirationTime = new Date().getTime() + TOKEN_EXPIRATION_TIME;
        localStorage.setItem("jwt", response.data.token);
        localStorage.setItem("is_admin", response.data.user.is_admin);
        localStorage.setItem("jwtExpiration", expirationTime);
        localStorage.setItem("user", response.data.user.username);
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Check if the token has expired
const isTokenExpired = () => {
  const currentTime = new Date().getTime();
  const storedExpirationTime = localStorage.getItem("jwtExpiration");
  return storedExpirationTime && currentTime > storedExpirationTime;
};

// Create the login slice
const loginSlice = createSlice({
  name: "login",
  initialState: {
    isLoading: false,
    error: null,
    user: null,
  },
  reducers: {
    logout: () => {
      localStorage.clear();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload; // Store user data after login
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload; // Store error message on failure
      });
  },
});

// Handle token expiration check on login slice initialization
if (isTokenExpired()) {
  localStorage.removeItem("jwt");
  localStorage.removeItem("jwtExpiration");
  localStorage.removeItem("is_admin");
}

// Export the async thunk action and the login slice reducer
export default loginSlice.reducer;
export const { logout } = loginSlice.actions;
