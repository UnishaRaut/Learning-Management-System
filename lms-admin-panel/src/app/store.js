import { configureStore } from "@reduxjs/toolkit";
import instructorReducer from "../Features/instructor/instructorSlice";
import authReducer from "../Features/api/authSlice";
import { authApi } from "../Features/api/authApi";
import { apiSlice } from "../Features/api/apiSlice";
import { adminPurchaseApi } from "../Features/api/adminPurchaseApi"; 
import { adminStatsApi } from "../Features/api/adminStatsApi";
import { adminUserApi } from "../Features/api/adminUserApi"; // <-- import adminUsersApi
import { adminCoursesApi } from "../Features/api/adminCoursesApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    instructor: instructorReducer,
    [authApi.reducerPath]: authApi.reducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
    [adminPurchaseApi.reducerPath]: adminPurchaseApi.reducer,
    [adminStatsApi.reducerPath]: adminStatsApi.reducer,
    [adminUserApi.reducerPath]: adminUserApi.reducer, 
    [adminCoursesApi.reducerPath]: adminCoursesApi.reducer,// <-- add reducer here
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(apiSlice.middleware)
      .concat(adminPurchaseApi.middleware)
      .concat(adminStatsApi.middleware)
      .concat(adminUserApi.middleware)
      .concat(adminCoursesApi.middleware), // <-- add middleware here
});
