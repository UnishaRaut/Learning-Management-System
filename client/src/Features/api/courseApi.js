import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_API = "http://localhost:3000/api/v1/course";

export const courseApi = createApi({
  reducerPath: "courseApi",
  tagTypes: ["Review"],
  baseQuery: fetchBaseQuery({
    baseUrl: COURSE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    // Get published courses (public)
    getPublishedCourse: builder.query({
      query: () => "/published-courses",
    }),

    // Search courses with filters (public)
   getSearchCourse: builder.query({
  query: ({ searchQuery, categories, levels, sortByPrice }) => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.append('query', searchQuery);
    if (categories?.length) params.append('categories', categories.join(','));
    if (levels?.length) params.append('levels', levels.join(','));
    if (sortByPrice) params.append('sortByPrice', sortByPrice);
    
    return `/search?${params.toString()}`;
  },
}),
    // Get course by ID (public)
    getCourseById: builder.query({
      query: (courseId) => `/${courseId}`,
    }),

    
    // Get reviews for a course
    getReviews: builder.query({
      query: (courseId) => `/${courseId}/reviews`,
      providesTags: (result, error, courseId) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: "Review", id: _id })),
              { type: "Review", id: `COURSE_${courseId}_REVIEWS` },
            ]
          : [{ type: "Review", id: `COURSE_${courseId}_REVIEWS` }],
    }),

    // Add a review to a course
    addReview: builder.mutation({
      query: ({ courseId, review }) => ({
        url: `/${courseId}/reviews`,
        method: "POST",
        body: review,
      }),
      invalidatesTags: (result, error, { courseId }) => [
        { type: "Review", id: `COURSE_${courseId}_REVIEWS` },
      ],
    }),
  }),
});

export const {
  useGetPublishedCourseQuery,
  useGetSearchCourseQuery,
  useGetCourseByIdQuery,
  useGetReviewsQuery,
  useAddReviewMutation,
} = courseApi;
