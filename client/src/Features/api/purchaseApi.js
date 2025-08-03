// src/Features/api/purchaseApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_PURCHASE_API = "http://localhost:3000/api/v1/purchase";

export const purchaseApi = createApi({
  reducerPath: "purchaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: COURSE_PURCHASE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    createPurchaseWithScreenshot: builder.mutation({
      query: ({ courseId, email, phone, screenshot, courseTitle, coursePrice, paymentId }) => {
        const formData = new FormData();
        formData.append("courseId", courseId);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("screenshot", screenshot);
        formData.append("courseTitle", courseTitle);
        formData.append("coursePrice", coursePrice);
        formData.append("paymentId", paymentId);

        return {
          url: "/",
          method: "POST",
          body: formData,
        };
      },
    }),

    getCourseDetailWithStatus: builder.query({
      query: (courseId) => `/course/${courseId}/detail-with-status`,
    }),

    getUserPurchasedCourses: builder.query({
      query: () => `/my-purchases`, // example user-specific purchases endpoint
    }),
  }),
});

export const {
  useCreatePurchaseWithScreenshotMutation,
  useGetCourseDetailWithStatusQuery,
  useGetUserPurchasedCoursesQuery,
} = purchaseApi;
