import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const certificateApi = createApi({
  reducerPath: 'certificateApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api/v1',
    credentials: 'include',
  }),
  tagTypes: ['Certificate'],
  endpoints: (builder) => ({
    // Get all certificates (updated response handling)
    getUserCertificates: builder.query({
      query: () => 'certificates/user/certificates',
      providesTags: ['Certificate'],
      transformResponse: (response) => response.certificates
    }),

    // Issue certificate
    createCertificate: builder.mutation({
      query: (courseId) => ({
        url: 'certificates/issue',
        method: 'POST',
        body: { courseId },
      }),
      invalidatesTags: ['Certificate'],
    }),

    // Download PDF endpoint (fixed)
    downloadCertificate: builder.mutation({
      query: (certificateId) => ({
        url: `certificates/${certificateId}/download`,
        method: 'GET',
        responseHandler: (response) => response.blob(),
        cache: 'no-cache',
      }),
      transformResponse: (response) => {
        return { data: response }; // Wrap blob to prevent serialization issues
      },
    }),

    // Check eligibility before issuing
    checkCertificateEligibility: builder.query({
      query: (courseId) => `certificates/check-eligibility/${courseId}`,
    }),

    // Verify certificate (public endpoint)
    verifyCertificate: builder.query({
      query: (verificationCode) => ({
        url: `public/certificates/verify/${verificationCode}`,
        credentials: 'omit',
      }),
    }),
  }),
});

export const {
  useGetUserCertificatesQuery,
  useCreateCertificateMutation,
  useDownloadCertificateMutation,
  useCheckCertificateEligibilityQuery,
  useLazyVerifyCertificateQuery,
} = certificateApi;