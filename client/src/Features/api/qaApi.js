import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const qaApi = createApi({
  reducerPath: "qaApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api", // ✅ Backend base URL
    credentials: "include",
  }),
  tagTypes: ["Question"],
  endpoints: (builder) => ({
    // Get all questions
    getQuestions: builder.query({
      query: () => "questions", // GET /api/questions
      providesTags: ["Question"],
    }),

    // Create a question (Student)
    createQuestion: builder.mutation({
      query: (questionText) => ({
        url: "questions", // POST /api/questions
        method: "POST",
        body: { text: questionText },
      }),
      invalidatesTags: ["Question"],
    }),

    // Create an answer (Instructor)
    createAnswer: builder.mutation({
      query: ({ questionId, answerText }) => ({
        url: `questions/${questionId}/answers`, // POST /api/questions/:questionId/answers
        method: "POST",
        body: { text: answerText },
      }),
      invalidatesTags: ["Question"],
    }),

    // Like a question
    likeQuestion: builder.mutation({
      query: (questionId) => ({
        url: `questions/${questionId}/like`, // PUT /api/questions/:questionId/like
        method: "PUT",
      }),
      invalidatesTags: ["Question"],
    }),

    // Like an answer
    likeAnswer: builder.mutation({
      query: (answerId) => ({
        url: `answers/${answerId}/like`, // PUT /api/answers/:answerId/like
        method: "PUT",
      }),
      invalidatesTags: ["Question"],
    }),
  }),
});

export const {
  useGetQuestionsQuery,
  useCreateQuestionMutation,
  useCreateAnswerMutation,
  useLikeQuestionMutation,
  useLikeAnswerMutation,
} = qaApi;