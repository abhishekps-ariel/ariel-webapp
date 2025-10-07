import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import { routes } from "../routes/routes";

function Layout() {
  const location = useLocation();
  const noNavbarRoutes = ["/login", "/register"]; // add any route where navbar should be hidden
  const noFooterRoutes = ["/login", "/register"]; // add any route where footer should be hidden

  return (
    <div className="min-h-screen flex flex-col">
      {/* Render Navbar only if the current route is NOT in noNavbarRoutes */}
      {!noNavbarRoutes.includes(location.pathname) && <Navbar />}

      <main className="flex-1">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {routes.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
          </Routes>
        </Suspense>
      </main>

      {/* Render Footer only if the current route is NOT in noFooterRoutes */}
      {!noFooterRoutes.includes(location.pathname) && <Footer />}
    </div>
  );
}
export default Layout;