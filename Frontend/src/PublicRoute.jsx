/* eslint-disable no-unused-vars */
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./features/auth/hooks/useAuth";

const PublicRoute = ({ children }) => {
  const { user, authLoading } = useAuth();

  if (authLoading) return <p>Checking authentication...</p>;

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;
