import { JSX, lazy } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";


const HomePage = lazy(() => import("../pages/HomePage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const ContactPage = lazy(() => import("../pages/ContactPage"));
const ReviewPage = lazy(() => import("../pages/ReviewPage"));
const LoginPage = lazy(() => import("../pages/Auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/Auth/RegisterPage"));




interface RouteType {
  path: string;
  element: JSX.Element;
}

const ProtectedRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export const routes: RouteType[] = [
  {
    path: "/",
    element: <Navigate to="/home" replace />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "/reviews",
    element: <ReviewPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
   {
    path: "/register",
    element: <RegisterPage />,
  }
];
