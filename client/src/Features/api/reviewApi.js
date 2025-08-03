import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = "http://localhost:3000/api/v1/";

export const reviewApi = createApi({
  reducerPath: "reviewApi",
  baseQuery: fetchBaseQuery({ 
    baseUrl: BASE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    }
  }),
  tagTypes: ["Reviews"],
  endpoints: (builder) => ({
    getCourseReviews: builder.query({
      query: (courseId) => `course/${courseId}/reviews`,
      providesTags: (result, error, courseId) => [
        { type: "Reviews", id: courseId },
        { type: "Reviews", id: "LIST" }
      ],
      transformResponse: (response) => ({
        reviews: response.reviews || [],
        averageRating: response.averageRating || 0,
        totalReviews: response.reviews?.length || 0
      })
    }),

    addCourseReview: builder.mutation({
      query: ({ courseId, rating, comment }) => ({
        url: `course/${courseId}/reviews`,
        method: "POST",
        body: { rating, comment }
      }),
      invalidatesTags: (result, error, { courseId }) => [
        { type: "Reviews", id: courseId },
        { type: "Reviews", id: "LIST" }
      ]
    }),

    updateCourseReview: builder.mutation({
  query: ({ courseId, reviewId, rating, comment }) => ({
    url: `course/${courseId}/reviews/${reviewId}`,
    method: "PUT",
    body: { rating, comment }
  }),
  invalidatesTags: (result, error, { courseId }) => [
    { type: "Reviews", id: courseId },
    { type: "Reviews", id: "LIST" }
  ]
}),


    // Corrected delete endpoint
    deleteCourseReview: builder.mutation({
      query: ({ courseId, reviewId }) => ({
        url: `course/${courseId}/reviews/${reviewId}`,
        method: "DELETE"
      }),
      invalidatesTags: (result, error, { courseId }) => [
        { type: "Reviews", id: courseId },
        { type: "Reviews", id: "LIST" }
      ],
      async onQueryStarted({ courseId, reviewId }, { dispatch, queryFulfilled }) {
        // Optimistic update
        const patchResult = dispatch(
          reviewApi.util.updateQueryData("getCourseReviews", courseId, (draft) => {
            const index = draft.reviews.findIndex(review => review._id === reviewId);
            if (index !== -1) {
              const oldRating = draft.reviews[index].rating;
              draft.reviews.splice(index, 1);
              draft.totalReviews = draft.reviews.length;
              draft.averageRating = draft.totalReviews > 0 
                ? draft.reviews.reduce((sum, review) => sum + review.rating, 0) / draft.totalReviews
                : 0;
            }
          })
        );
        
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      }
    }),

    getCourseRatingStats: builder.query({
      query: (courseId) => `course/${courseId}/rating-stats`,
      providesTags: (result, error, courseId) => [
        { type: "Reviews", id: courseId }
      ]
    })
  })
});

export const {
  useGetCourseReviewsQuery,
  useAddCourseReviewMutation,
  useUpdateCourseReviewMutation,
  useDeleteCourseReviewMutation,
  useGetCourseRatingStatsQuery
} = reviewApi;