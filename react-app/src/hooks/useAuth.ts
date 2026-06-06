/**
 * useAuth
 * -------
 * Minimal authentication hook. Replace the stub below with your real
 * auth logic (JWT, session cookie, Supabase, Auth0, etc.).
 *
 * The hook intentionally defaults to `isAuthenticated: true` so the
 * /notes protected route is accessible in development without a login page.
 * Flip it to `false` to test the redirect behaviour of <ProtectedRoute>.
 */

interface AuthState {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): AuthState {
  // ── TODO: replace with real auth state (context / zustand / etc.) ──────────
  const isAuthenticated = true; // ← set to false to test ProtectedRoute redirect

  return {
    isAuthenticated,
    user: isAuthenticated ? { name: "Demo User", email: "demo@example.com" } : null,
    login: () => console.info("login() not yet implemented"),
    logout: () => console.info("logout() not yet implemented"),
  };
}
