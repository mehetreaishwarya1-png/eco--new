
import React from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";

import Navbar from "./page/NavbarPage";
import Footer from "./page/FooterPage";
import ScrollTop from "./page/ScrollTop";

import HomePage from "./page/HomePage";
import AboutPage from "./page/AboutPage";
import ContactPage from "./page/ContactPage";
import ServicesPage from "./page/ServicesPage";
import SearchResults from "./page/SearchResult";
import PropertyDetails from "./page/PropertyDetails";

import LoginPage from "./page/LoginPage";

import ProtectedRoutePage from "./page/ProtectedRoutePage";
import AdminDashboardPage from "./page/AdminPage";
import UserDashboardPage from "./page/UserPage";

// CHECK LOGIN AND USER ROLE
function RequireRole({ allowedRole, children }) {
  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    user = null;
  }

  // USER NOT LOGGED IN
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // CHECK USER ROLE
  const role = String(user.role || "")
    .toUpperCase()
    .replace(/^ROLE_/, "");

  // ROLE NOT MATCHED
  if (role !== allowedRole) {
    if (role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }

    if (role === "USER") {
      return <Navigate to="/user" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  const location = useLocation();

  // CHECK DASHBOARD AND LOGIN PAGES
  const isAdminDashboard = location.pathname.startsWith("/admin");
  const isUserDashboard = location.pathname.startsWith("/user");
  const isLoginPage = location.pathname === "/login";

  // HIDE NAVBAR AND FOOTER ON THESE PAGES
  const hideLayout =
    isAdminDashboard || isUserDashboard || isLoginPage;

  return (
    <div className="flex min-h-screen flex-col">

      {/* SCROLL TO TOP */}
      <ScrollTop />

      {/* NAVBAR */}
      {!hideLayout && <Navbar />}

      {/* PAGE CONTENT */}
      <main className="flex flex-1 flex-col">

        <Routes>

          {/* PUBLIC PAGES */}

          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="/services"
            element={<ServicesPage />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route
            path="/search"
            element={<SearchResults />}
          />

          <Route
            path="/property/:id"
            element={<PropertyDetails />}
          />

          {/* LOGIN + REGISTER SAME PAGE */}

          <Route
            path="/login"
            element={<LoginPage />}
          />

          {/* ADMIN DASHBOARD */}

          <Route
            path="/admin"
            element={
              <RequireRole allowedRole="ADMIN">
                <AdminDashboardPage />
              </RequireRole>
            }
          />

          {/* USER DASHBOARD */}

          <Route
            path="/user"
            element={
              <RequireRole allowedRole="USER">
                <UserDashboardPage />
              </RequireRole>
            }
          />

          {/* ADD PROPERTY */}

          <Route
            path="/add-property"
            element={<ProtectedRoutePage />}
          />

          {/* INVALID URL */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </main>

      {/* FOOTER */}
      {!hideLayout && <Footer />}

    </div>
  );
}

export default App;
