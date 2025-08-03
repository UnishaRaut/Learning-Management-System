import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminCoursesApi = createApi({
  reducerPath: "adminCoursesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api/v1/admin",
    credentials: "include",
  }),
  tagTypes: ["Courses"],
  endpoints: (builder) => ({
    getAllCourses: builder.query({
      query: () => "/courses",
      providesTags: ["Courses"],
    }),
    toggleCoursePublish: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}/toggle-publish`,
        method: "PATCH",
      }),
      invalidatesTags: ["Courses"],
    }),
    deleteCourse: builder.mutation({
      query: (id) => ({
        url: `/courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Courses"],
    }),
  }),
});

export const {
  useGetAllCoursesQuery,
  useToggleCoursePublishMutation,
  useDeleteCourseMutation,
} = adminCoursesApi;
