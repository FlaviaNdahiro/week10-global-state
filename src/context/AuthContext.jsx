import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { useDispatch } from "react-redux";
import { loggedOut } from "../app/actions";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);

  function login(name, email) {
    setUser({ name, email });
  }

  function logout() {
    setUser(null);
    dispatch(loggedOut());
  }

  const value = useMemo(
    () => ({ user, login, logout }),
    [user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
