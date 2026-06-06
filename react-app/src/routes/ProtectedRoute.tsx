import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

/**
 * ProtectedRoute
 * --------------
 * Guards child routes behind an authentication check.
 * Unauthenticated users are redirected to "/" and the attempted
 * path is preserved in `location.state.from` so you can redirect
 * back after a successful login.
 *
 * Usage (in routes/index.tsx):
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/dashboard" element={<Dashboard />} />
 *   </Route>
 */
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Replace `"/"` with `"/login"` once you add a login page
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
