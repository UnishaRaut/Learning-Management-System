import React from "react";
import Signup from "./pages/Signup";
import Login from "./pages/login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import HeroSection from "./pages/student/HeroSection";
import MainLayout from "./layout/MainLayout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Courses from "./pages/student/Courses";
import MyLearning from "./pages/student/MyLearning";
import Profile from "./pages/student/Profile";
import Dashboard from "./pages/instructor/InstructorDashboard";
import Sidebar from "./pages/instructor/Sidebar";
import AddCourse from "./pages/instructor/course/AddCourse";
import EditCourse from "./pages/instructor/course/EditCourse";
import CreateLecture from "./pages/instructor/lecture/CreateLecture";
import EditLecture from "./pages/instructor/lecture/EditLecture";
import CourseDetail from "./pages/student/CourseDetail";
import PaymentPage from "./pages/student/PaymentPage";
import { Toaster } from "react-hot-toast";
import CourseProgress from "./pages/student/CourseProgress";
import MyCertificates from "./pages/student/MyCertificates";
import SearchPage from "./pages/student/SearchPage";
import WhyChooseUs from "./components/whychooseus";
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import InstructorSidebar from "./pages/instructor/Sidebar";
import InstructorCourseTable from "./pages/instructor/course/CourseTable";
import InstructorQASection from "./components/QASection";
// ✅ Removed: import ProtectedRoute from "./components/ProtectedRoutes";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: (
          <>
            <HeroSection />
            <Courses />
            <WhyChooseUs />
            <InstructorQASection />
          </>
        ),
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "reset-password/:token",
        element: <ResetPassword />,
      },
      {
        path: "course/search",
        element: <SearchPage />,
      },
      {
        path: "course-detail/:courseId",
        element: <CourseDetail />,
      },

      // Formerly protected student routes (now public)
      {
        path: "my-learning",
        element: <MyLearning />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "student/payment",
        element: <PaymentPage />,
      },
      {
        path: "course-progress/:courseId",
        element: <CourseProgress />,
      },
      {
        path: "my-certificates",
        element: <MyCertificates />,
      },

      // Formerly protected admin routes (now public)
      {
        path: "admin",
        element: <Sidebar />,
        children: [
          { path: "dashboard", element: <Dashboard /> },
          { path: "course/create", element: <AddCourse /> },
          { path: "course/:courseId", element: <EditCourse /> },
          { path: "course/:courseId/lecture", element: <CreateLecture /> },
          {
            path: "course/:courseId/lecture/:lectureId",
            element: <EditLecture />,
          },
        ],
      },

      // Formerly protected instructor routes (now public)
      {
        path: "instructor",
        element: <InstructorSidebar />,
        children: [
          { path: "dashboard", element: <InstructorDashboard /> },
          { path: "courses", element: <InstructorCourseTable /> },
          { path: "courses/create", element: <AddCourse /> },
          { path: "courses/:courseId", element: <EditCourse /> },
          { path: "courses/:courseId/lecture", element: <CreateLecture /> },
          {
            path: "courses/:courseId/lecture/:lectureId",
            element: <EditLecture />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <main>
      <RouterProvider router={appRouter} />
      <Toaster position="top-right" />
    </main>
  );
}

export default App;
