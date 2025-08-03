import React from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/v1/admin/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to logout");

      toast.success("Logged out successfully");
      navigate("/admin/login");
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      <h1 className="text-xl font-semibold text-gray-800">Admin Dashboard</h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
      >
        Logout
      </button>
    </div>
  );
};

export default AdminNavbar;
