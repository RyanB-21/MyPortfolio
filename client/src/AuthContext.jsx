import { createContext, useContext, useState } from "react";
import { apiRequest } from "./api";

// AuthContext lets any page ask "who is signed in?" without passing
// the information down through every component by hand.
const AuthContext = createContext(null);

const emptyAuth = { token: null, user: null };

// Reads the saved login from the browser, so refreshing the page
// does not sign the user out.
function loadSavedAuth() {
  try {
    const saved = localStorage.getItem("auth");
    return saved ? JSON.parse(saved) : emptyAuth;
  } catch {
    return emptyAuth;
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadSavedAuth);

  // Signs the user in through the backend and remembers the token
  const signin = async (email, password) => {
    const data = await apiRequest("/auth/signin", "POST", { email, password });
    const newAuth = { token: data.token, user: data.user };
    localStorage.setItem("auth", JSON.stringify(newAuth));
    setAuth(newAuth);
    return data.user;
  };

  // Signs the user out and forgets the token
  const signout = async () => {
    try {
      await apiRequest("/auth/signout");
    } catch {
      // even if the server call fails, still sign out on this side
    }
    localStorage.removeItem("auth");
    setAuth(emptyAuth);
  };

  const value = {
    token: auth.token,
    user: auth.user,
    isSignedIn: !!auth.token,
    isAdmin: auth.user?.role === "admin",
    signin,
    signout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Shortcut that pages use: const { user, isAdmin } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}