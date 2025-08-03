import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const ProtectedRoute = ({ children, roles = [] }) => {
  const { user, isLoading, isFetching } = useAuth();

  const isAuthLoading = isLoading || isFetching;

  // While loading, show fallback
  if (isAuthLoading) {
    return <div>Loading...</div>;
  }

  // If no user after loading, redirect to login
  if (!user || !user._id) {
    console.log("🔒 Redirecting to login due to missing user");
    return <Navigate to="/login" replace />;
  }

  // Optional role protection
  if (roles.length && (!user.role || !roles.includes(user.role))) {
    console.log("🚫 Access denied for role:", user.role);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
