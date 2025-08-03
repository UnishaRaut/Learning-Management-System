import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn, userLoggedOut } from "./authSlice";

const USER_API = "http://localhost:3000/api/v1/user/";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: USER_API,
    credentials: "include",
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    // REGISTER (unchanged)
    registerUser: builder.mutation({
      query: (inputData) => ({
        url: "register",
        method: "POST",
        body: inputData,
      }),
    }),

    // LOGIN
    loginUser: builder.mutation({
      query: (inputData) => ({
        url: "login",
        method: "POST",
        body: inputData,
      }),
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          dispatch(userLoggedIn({ user: result.data.user }));
          dispatch(authApi.util.invalidateTags(["User"])); 
        } catch (error) {
          console.error("Login error:", error);
        }
      },
    }),

    
    loadUser: builder.query({
      query: () => ({
        url: "profile",
        method: "GET",
        credentials: "include",
      }),
      providesTags: ["User"],
      
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          dispatch(userLoggedIn({ user: result.data.user }));
        } catch (error) {
          console.error("Load user error:", error);
          dispatch(userLoggedIn({ user: null })); // Clear on error
        }
      },
    }),

    // LOGOUT 
   logoutUser: builder.mutation({
  query: () => ({
    url: "logout",
    method: "GET",
  }),
  async onQueryStarted(arg, { queryFulfilled, dispatch }) {
    try {
      await queryFulfilled;
      dispatch(userLoggedOut()); 
      dispatch(authApi.util.invalidateTags(["User"]));
    } catch (error) {
      console.error("Logout error:", error);
    }
  },
}),

    // FORGOT PASSWORD 
    forgotPassword: builder.mutation({
      query: (data) => ({
        url: "forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    // RESET PASSWORD (unchanged)
    resetPassword: builder.mutation({
      query: ({ token, password }) => ({
        url: `reset-password/${token}`,
        method: "PUT",
        body: { password },
      }),
    }),

    // UPDATE PROFILE (unchanged)
    updateUser: builder.mutation({
      query: (formData) => ({
        url: "profile/update",
        method: "PUT",
        body: formData,
        credentials: "include",
      }),
      invalidatesTags: ["User"], 
    }),
  }),
});


export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useLoadUserQuery,
  useLogoutUserMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useUpdateUserMutation,
} = authApi;