import { configureStore } from "@reduxjs/toolkit";
import { productSlice } from './cafeSlice'
// fetch users from the given endpoint

export const store = configureStore({
  reducer: {
    data: productSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store;
