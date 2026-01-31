import { Navigate, useNavigate, Outlet } from "react-router-dom";
import { useEffect } from "react";

const ProtectedRoute = () => {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  // ✅ Если нет токена → на onboarding
  if (!token) {
    return <Navigate to="/onboarding" replace />;
  }

  // ✅ Есть токен → показываем содержимое
  return <Outlet />;
};

export default ProtectedRoute;
