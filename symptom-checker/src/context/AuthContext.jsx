import { createContext, useContext, useState, useCallback } from "react";
import { saveAuth, clearAuth, getUser, getToken, generateToken } from "../utils/auth";
import { loginUser, registerUser } from "../utils/users";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getUser);
  const [token, setToken] = useState(getToken);

  const login = useCallback(async (email, password) => {
    const userData = loginUser(email, password);
    const tok = generateToken();
    saveAuth(userData, tok);
    setUser(userData);
    setToken(tok);
    return userData;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const userData = registerUser(name, email, password);
    const tok = generateToken();
    saveAuth(userData, tok);
    setUser(userData);
    setToken(tok);
    return userData;
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
