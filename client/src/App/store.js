import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { authApi } from "@/Features/api/authApi";
import { courseApi } from "@/Features/api/courseApi";
import { purchaseApi } from "@/Features/api/purchaseApi";
import { courseProgressApi } from "@/Features/api/courseProgressApi";
import { certificateApi } from "@/Features/api/certificateApi";  // <-- Import certificateApi
import { instructorCourseApi } from "@/Features/api/instructorCourseApi";
import { instructorStatsApi } from "@/Features/api/instructorStatsApi";
import { reviewApi } from "@/Features/api/reviewApi";
import { notificationApi } from "@/Features/api/notificationApi";
import { qaApi } from "@/Features/api/qaApi";

export const appStore = configureStore({
  reducer: rootReducer,
  middleware: (defaultMiddleware) =>
    defaultMiddleware().concat(
      authApi.middleware,
      courseApi.middleware,
      purchaseApi.middleware,
      courseProgressApi.middleware,
      certificateApi.middleware,
      instructorCourseApi.middleware,  // <-- Add certificateApi middleware here
    instructorStatsApi.middleware,
    reviewApi.middleware,
    notificationApi.middleware,
      qaApi.middleware,
    ),
});

// Optional: preload user data
const initializeApp = async () => {
  await appStore.dispatch(
    authApi.endpoints.loadUser.initiate({}, { forceRefetch: true })
  );
};

initializeApp();
