import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App.jsx";
import Onboarding from "../pages/onboarding/onboarding.jsx";
import Home from "../pages/home/home.jsx";
import Sections from "../pages/sections.jsx";
import Notes from "../pages/notes/notes.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Profile from "../pages/profile/profile.jsx";

export const router = createBrowserRouter([
  // ✅ PUBLIC: Только onboarding
  {
    path: "/onboarding",
    element: <Onboarding />
  },

  // ✅ PROTECTED: Layout + Header
  {
    path: "/",
    element: <App />,  // ← Header + ScrollY + Outlet
    children: [
      // ✅ Protected wrapper для ВСЕХ защищенных роутов
      {
        element: <ProtectedRoute />,
        children: [
          { 
            index: true, 
            element: <Navigate to="/home" replace />  // ✅ Главная = Home!
          },
          { path: "home", element: <Home /> },     // ✅ Защищенная!
          { path: "sections", element: <Sections /> },
          { path: "notes", element: <Notes /> },
          { path: "profile", element: <Profile /> },
          { path: "*", element: <Navigate to="/home" replace /> }
        ]
      }
    ]
  }
]);
