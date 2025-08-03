// src/features/api/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',              // name of the slice in the store
  baseQuery: fetchBaseQuery({
      baseUrl: 'http://localhost:5000',            // adjust base URL if needed
    credentials: 'include',        // include credentials with requests
  }),
  endpoints: (builder) => ({}),    // empty initially
});

export default apiSlice;
