// features/auth/authSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, forgotPassword } from "./authThunks";

// ✅ Safe token getter for Next.js (SSR)
const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

// Initial state
const initialState = {
  user: null,
  token: getToken(), // ✅ SSR-safe
  loading: false,
  error: null,
  success: null,
};

// Helper functions for DRY
const setPending = (state) => {
  state.loading = true;
  state.error = null;
  state.success = null;
};

const setRejected = (state, action, fallbackMsg) => {
  state.loading = false;
  state.error = action.payload ?? fallbackMsg;
};

// Auth slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
    },
    clearSuccess: (state) => {
      state.success = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, setPending)
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user ?? null;
        state.token = action.payload.access_token ?? null;

        if (typeof window !== "undefined" && action.payload.access_token) {
          localStorage.setItem("token", action.payload.access_token);
        }

        state.success = "Login successful!";
      })
      .addCase(loginUser.rejected, (state, action) =>
        setRejected(state, action, "Login failed")
      )

      // REGISTER
      .addCase(registerUser.pending, setPending)
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload?.message ?? "Registered successfully!";
      })
      .addCase(registerUser.rejected, (state, action) =>
        setRejected(state, action, "Registration failed")
      )

      // FORGOT PASSWORD
      .addCase(forgotPassword.pending, setPending)
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload?.message ?? "Password reset link sent!";
      })
      .addCase(forgotPassword.rejected, (state, action) =>
        setRejected(state, action, "Password reset failed")
      );
  },
});

export const { logout, clearSuccess, clearError } = authSlice.actions;
export default authSlice.reducer;
