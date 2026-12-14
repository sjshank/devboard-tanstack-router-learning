import React from "react";

export type AuthState = {
  isAuthenticated: boolean;
  user: {id: number; name: string; role: "admin" | "member"} | null;
  login: (isAdmin?: boolean) => void;
  logout: () => void;
};

// eslint-disable-next-line
export const AuthContext = React.createContext<AuthState | undefined>(undefined);
// eslint-disable-next-line
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [user, setUser] = React.useState<{id: number; name: string; role: "admin" | "member"} | null>(null);

  const login = (isAdmin?: boolean) => {
    setIsAuthenticated(true);
    setUser({id: 1, name: "John Doe", role: isAdmin ? "admin" : "member"});
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return <AuthContext.Provider value={{isAuthenticated, user, login, logout}}>{children}</AuthContext.Provider>;
};
