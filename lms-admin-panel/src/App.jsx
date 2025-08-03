import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminLayout from "./Layouts/AdminLayout";
import Users from "./Pages/AdminUserList";
import Instructors from "./Pages/Instructors";
import Courses from "./Pages/Courses";
import AdminLogin from "./Pages/AdminLogin";
import AdminDashboard from "./Pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ Admin login route (outside layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ✅ Admin dashboard routes (inside layout) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="admindashboard" element={<AdminDashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="instructors" element={<Instructors />} />
          <Route path="courses" element={<Courses />} />
        </Route>
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </BrowserRouter>
  );
}

export default App;