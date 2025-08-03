import authReducer from "../Features/api/authSlice";
import { combineReducers } from "@reduxjs/toolkit";
import { authApi } from "@/Features/api/authApi";
import { courseApi } from "@/Features/api/courseApi";
import { purchaseApi } from "@/Features/api/purchaseApi";
import { courseProgressApi } from "@/Features/api/courseProgressApi"; // <== Import this
import { certificateApi } from "@/Features/api/certificateApi";
import { instructorCourseApi } from "@/Features/api/instructorCourseApi";
import { instructorStatsApi } from "@/Features/api/instructorStatsApi";
import { reviewApi } from "@/Features/api/reviewApi";
import { notificationApi } from "@/Features/api/notificationApi";
import { qaApi } from "@/Features/api/qaApi";

const rootReducer = combineReducers({
  [authApi.reducerPath]: authApi.reducer,
  [courseApi.reducerPath]: courseApi.reducer,
  [purchaseApi.reducerPath]: purchaseApi.reducer,
  [courseProgressApi.reducerPath]: courseProgressApi.reducer,  // <== Add reducer here
   [certificateApi.reducerPath]: certificateApi.reducer,
   [instructorCourseApi.reducerPath]: instructorCourseApi.reducer,
    [instructorStatsApi.reducerPath]: instructorStatsApi.reducer,
     [reviewApi.reducerPath]: reviewApi.reducer,
     [notificationApi.reducerPath]: notificationApi.reducer,
     [qaApi.reducerPath]: qaApi.reducer,
  auth: authReducer,
});

export default rootReducer;
