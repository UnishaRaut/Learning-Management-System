// src/redux/api/notificationApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const NOTIFICATION_API = "http://localhost:3000/api/notifications";

export const notificationApi = createApi({
  reducerPath: "notificationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: NOTIFICATION_API,
    credentials: "include", // sends cookie/session
  }),
 // In notificationApi.js
endpoints: (builder) => ({
  getNotifications: builder.query({
    query: () => `/`,
    providesTags: (result = [], error, arg) =>
      result
        ? [
            ...result.map(({ _id }) => ({ type: 'Notification', id: _id })),
            { type: 'Notification', id: 'LIST' },
          ]
        : [{ type: 'Notification', id: 'LIST' }],
  }),
  markAsRead: builder.mutation({
    query: (id) => ({
      url: `/${id}/read`,
      method: "PATCH",
    }),
    invalidatesTags: [{ type: 'Notification', id: 'LIST' }],
  }),
}),

});

export const {
  useGetNotificationsQuery,
  useMarkAsReadMutation,
} = notificationApi;
