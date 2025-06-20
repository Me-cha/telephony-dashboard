import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authApis } from "../utils/apis";
import { apiRequest } from "../utils/request";

// Need to changes api
export const loginUser = createAsyncThunk("loginUser", async (payload) => {
  const response = await apiRequest("POST", `${authApis.login}`, payload);
  return response;
});

export const initChat = createAsyncThunk("initChat", async () => {
  const response = await apiRequest("GET", `${authApis.initChat}`);
  return response;
});

const Auth = createSlice({
  name: "auth",
  initialState: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.shipmentSlice = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
      });
  },
});

export default Auth.reducer;
