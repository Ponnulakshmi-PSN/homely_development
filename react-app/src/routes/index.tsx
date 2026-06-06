import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Notes from "../pages/Notes";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";

/**
 * AppRoutes
 * ---------
 * Single source of truth for all application routes.
 *
 * Route map:
 *   /          → Home
 *   /about     → About
 *   /notes     → Notes  (protected – requires auth)
 *   *          → NotFound (404)
 *
 * Adding a new route:
 *   <Route path="/my-path" element={<MyPage />} />
 *
 * Adding a new protected route:
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/secret" element={<Secret />} />
 *   </Route>
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />

      {/* Protected section — wrap any private pages here */}
      <Route element={<ProtectedRoute />}>
        <Route path="/notes" element={<Notes />} />
      </Route>

      {/* 404 catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
