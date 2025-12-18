// src/components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";

function PrivateRoute({ children, currentUser, requireAdmin = false }) {
  if (!currentUser) {
    // not logged in → go to login
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && currentUser.role !== "admin") {
    // logged in but not admin → go to home
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
