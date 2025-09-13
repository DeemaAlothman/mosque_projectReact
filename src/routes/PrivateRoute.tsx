// src/routes/PrivateRoute.tsx

import { Navigate } from "react-router-dom";
import { ReactNode } from "react";
import { useAuthStore } from "../store/useAuthStore"; // ✅ استيراد صحيح

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const token = useAuthStore((state) => state.token);

  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default PrivateRoute;
