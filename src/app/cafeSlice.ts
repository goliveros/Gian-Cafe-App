import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { ProductState } from "./types";
import axios from "axios";
import type { RootState } from "./store";

export const getProducts = createAsyncThunk("products/getProduct", async () => {
  return await axios.get("https://6921b007512fb4140be10779.mockapi.io/cafe/orders"
  ).then(function (response) {
    return response.data;
  });
});

const initialState: ProductState = {
  products: [],
  status: "pending",
};

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.products = action.payload;
        state.status = "fulfilled";
      })
      .addCase(getProducts.rejected, (state) => {
        state.status = "rejected";
      });
  },
});

export const getData = (state: RootState) => state.data;


export default productSlice.reducer
