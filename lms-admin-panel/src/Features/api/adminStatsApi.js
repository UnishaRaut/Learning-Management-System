import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminStatsApi = createApi({
  reducerPath: "adminStatsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api/v1/admin",
    credentials: "include",
  }),
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: () => "/dashboard",
    }),
  }),
});

export const { useGetDashboardStatsQuery } = adminStatsApi;
