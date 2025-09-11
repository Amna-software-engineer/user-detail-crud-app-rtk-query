import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "../Features/Api";
import  userSlice  from "../Features/UserSlice";

export const store = configureStore({
  reducer: {
   app: userSlice,
    [baseApi.reducerPath]: baseApi.reducer
  },
  middleware: (getDefaultMiddleware) => [
    ...getDefaultMiddleware(),
    baseApi.middleware,
  ],
});
