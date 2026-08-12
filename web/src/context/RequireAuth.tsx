import { useContext, useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate } from "react-router-dom";
import { api } from "../services/api";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { token, login, logout } = useContext(AuthContext)!;

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    async function validateToken() {
      if (!token) {
        setAuthorized(false);
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/me");
        console.log("USER DO /ME", response.data.user);

        login(response.data.user, token);
        setAuthorized(true);
      } catch {
        logout();
        setAuthorized(false);
      } finally {
        setLoading(false);
      }
    }

    validateToken();
  }, [token, login, logout]);

  if (loading) {
    return <div>Verificando sessão...</div>;
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
