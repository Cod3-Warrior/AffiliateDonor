import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { http } from "../lib/api";

export type UserRole = "donor" | "partner" | "admin";

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
  avatarUrl?: string;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  register: (payload: { email: string; password: string; role: UserRole }) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = "affiliatedonor_token";
const USER_KEY = "affiliatedonor_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Load token from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    const storedUser = localStorage.getItem(USER_KEY);

    if (storedToken) {
      setToken(storedToken);
    }

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as User;
        setUser(parsedUser);
      } catch (error) {
        console.error("Failed to parse stored user", error);
        localStorage.removeItem(USER_KEY);
      }
    }

    const initialize = async () => {
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        await http.get("/auth/verify");
        await refreshProfile();
      } catch (error) {
        console.warn("Token verification failed", error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    initialize();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login: AuthContextValue["login"] = async ({ email, password }) => {
    const response = await http.post<{ token: string; user: User }>("/auth/login", {
      email,
      password
    }, { skipAuth: true });

    const newToken = response.data.token;
    const newUser = response.data.user;

    setToken(newToken);
    setUser(newUser);

    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));

    navigate("/dashboard", { replace: true });
  };

  const register: AuthContextValue["register"] = async ({ email, password, role }) => {
    await http.post("/auth/register", {
      email,
      password,
      role
    }, { skipAuth: true });

    await login({ email, password });
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    navigate("/login", { replace: true });
  };

  const refreshProfile = async () => {
    try {
      const response = await http.get<User>("/auth/profile");
      setUser(response.data);
      localStorage.setItem(USER_KEY, JSON.stringify(response.data));
    } catch (error) {
      console.error("Failed to refresh profile", error);
      logout();
    }
  };

  const value = useMemo<AuthContextValue>(() => ({
    user,
    token,
    loading,
    login,
    register,
    logout,
    refreshProfile
  }), [user, token, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
