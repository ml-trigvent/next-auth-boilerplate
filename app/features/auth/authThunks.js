// features/auth/authThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import API_URLS from "../../services/apiUrls";
// LOGIN
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(API_URLS.auth.login, credentials);
      if (!data.access_token) {
        return rejectWithValue("Login failed: token not returned");
      }

      localStorage.setItem("token", data.access_token);
      return data; // { user, token }
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || "Login failed");
    }
  }
);
// REGISTER
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(API_URLS.auth.register, userData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed"
      );
    }
  }
);

// FORGOT PASSWORD

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async ({ email }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(API_URLS.auth.forgotPassword, { email });
      return data;
    } catch (error) {
      console.error("Axios error object:", error);
      if (error.response) {
        return rejectWithValue(error.response.data.error || "Password reset failed");
      } else if (error.request) {
        return rejectWithValue("No response from server");
      } else {
        return rejectWithValue(error.message || "Password reset failed");
      }
    }
  }
);

