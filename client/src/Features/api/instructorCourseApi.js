import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const INSTRUCTOR_API = "http://localhost:3000/api/v1/instructor";

export const instructorCourseApi = createApi({
  reducerPath: "instructorCourseApi",
  tagTypes: ["Refetch_Creator_Course", "Refetch_Lecture"],
  baseQuery: fetchBaseQuery({
    baseUrl: INSTRUCTOR_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    // Create a new course
    createCourse: builder.mutation({
      query: ({ courseTitle, category }) => ({
        url: "/course",
        method: "POST",
        body: { courseTitle, category },
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),

    // Get all courses created by instructor
    getCreatorCourse: builder.query({
      query: () => ({
        url: "/courses",
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),

    // Edit a course (with form data)
    editCourse: builder.mutation({
      query: ({ formData, courseId }) => ({
        url: `/course/${courseId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),

    // Publish/unpublish course
    publishCourse: builder.mutation({
      query: ({ courseId, query }) => ({
        url: `/course/${courseId}/toggle-publish`,
        method: "PATCH",
        body: { publish: query },
      }),
    }),

    // Create a lecture
    createLecture: builder.mutation({
      query: ({ courseId, lectureTitle }) => ({
        url: `/course/${courseId}/lecture`,
        method: "POST",
        body: { lectureTitle },
      }),
      invalidatesTags: ["Refetch_Lecture"],
    }),

    // Get lectures of a course
    getCourseLecture: builder.query({
      query: (courseId) => ({
        url: `/course/${courseId}/lectures`,
        method: "GET",
      }),
      providesTags: ["Refetch_Lecture"],
    }),

    // Edit a lecture
    editLecture: builder.mutation({
      query: ({ courseId, lectureId, lectureTitle, videoInfo, isPreviewFree }) => ({
        url: `/course/${courseId}/lecture/${lectureId}`,
        method: "PUT",
        body: { lectureTitle, videoInfo, isPreviewFree },
      }),
      invalidatesTags: ["Refetch_Lecture"],
    }),

    // Remove a lecture
    removeLecture: builder.mutation({
      query: ({ lectureId }) => ({
        url: `/lecture/${lectureId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Refetch_Lecture"],
    }),

    // Get lecture by ID
    getLectureById: builder.query({
      query: (lectureId) => ({
        url: `/lecture/${lectureId}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useGetCreatorCourseQuery,
  useEditCourseMutation,
  usePublishCourseMutation,
  useCreateLectureMutation,
  useGetCourseLectureQuery,
  useEditLectureMutation,
  useRemoveLectureMutation,
  useGetLectureByIdQuery,
} = instructorCourseApi;
