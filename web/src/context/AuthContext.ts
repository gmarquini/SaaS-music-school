import { createContext } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  subscriptionPlan?: "basic" | "premium";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
