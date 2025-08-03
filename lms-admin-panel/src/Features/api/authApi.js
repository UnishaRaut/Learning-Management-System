// src/features/auth/authApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn, userLoggedOut } from "./authSlice";

const API_URL = "http://localhost:3000/api/v1/admin/";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    loginAdmin: builder.mutation({
      query: (credentials) => ({
        url: "login",
        method: "POST",
        body: credentials,
      }),
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const { data } = await queryFulfilled;
          if (data.user.role !== "admin") {
            throw new Error("Access denied. You are not an admin.");
          }
          dispatch(userLoggedIn({ user: data.user }));
        } catch (error) {
          throw error;
        }
      },
    }),
    logoutAdmin: builder.mutation({
      query: () => ({
        url: "logout",
        method: "GET",
      }),
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;
          dispatch(userLoggedOut());
        } catch (error) {
          console.error(error);
        }
      },
    }),
  }),
});

export const { useLoginAdminMutation, useLogoutAdminMutation } = authApi;
