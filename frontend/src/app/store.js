import { farmTypeApi } from "@/features/resources/farm-type/api/farmTypeApi";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    [farmTypeApi.reducerPath]: farmTypeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(farmTypeApi.middleware),
});

export default store;
