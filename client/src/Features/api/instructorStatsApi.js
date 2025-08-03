import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const instructorStatsApi = createApi({
  reducerPath: "instructorStatsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api/v1/instructor", // adjust if different
    credentials: "include",
  }),
  endpoints: (builder) => ({
    getInstructorStats: builder.query({
      query: () => "dashboard",
       providesTags: ["InstructorStats"],
    }),
  }),
});

export const { useGetInstructorStatsQuery } = instructorStatsApi;
