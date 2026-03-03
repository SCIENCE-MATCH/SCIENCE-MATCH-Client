import React from "react";
import { Navigate } from "react-router-dom";
import { getCookie } from "../libs/cookie";

const ProtectedRoute = ({ element: Component, allowedRoles }) => {
  const token = getCookie("aToken");
  const role = getCookie("role");

  if (!token) return <Navigate to={`${process.env.PUBLIC_URL}/`} />;

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={`${process.env.PUBLIC_URL}/`} />;
  }

  return Component;
};

export default ProtectedRoute;
