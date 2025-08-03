// src/Features/api/adminPurchaseApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const ADMIN_PURCHASE_API = "http://localhost:3000/api/v1/purchase";

export const adminPurchaseApi = createApi({
  reducerPath: "adminPurchaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: ADMIN_PURCHASE_API,
    credentials: "include",
  }),
  tagTypes: ['Purchases'],
  endpoints: (builder) => ({
    getAllPurchases: builder.query({
      query: (status) => ({
        url: "/admin/all",
        params: status ? { status } : {},
      }),
      providesTags: ['Purchases'],
    }),

    verifyPurchase: builder.mutation({
      query: (purchaseId) => ({
        url: `/admin/verify/${purchaseId}`,
        method: "PUT",
      }),
      invalidatesTags: ['Purchases'],
      async onQueryStarted(purchaseId, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          // You can add any post-verification logic here
          console.log(`Purchase ${purchaseId} verified successfully`);
        } catch (error) {
          console.error('Verification failed:', error);
        }
      },
    }),
  }),
});

export const {
  useGetAllPurchasesQuery,
  useVerifyPurchaseMutation,
} = adminPurchaseApi;