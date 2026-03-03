import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

export const AuthContext = createContext({
    selectedImage: null,
      setSelectedImage: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
    const [FrontendImage, setFrontendImage] = useState(null)
      const [backend, setBackendImage] = useState(null)
      const [selectedImage, setSelectedImage] = useState(null)

  // 🔥 Login
  const login = async (email, password) => {
    await api.post("/auth/signin", { email, password });
    await fetchUser(); // login এর পর server থেকে user নাও
  };

  // 🔥 Logout
  const logout = async () => {
    await api.get("/auth/logout");
    setUser(null);
  };

  // 🔥 Current User Fetch
  const fetchUser = async () => {
    try {
      const res = await api.get("/user/current-user", {withCredentials:true});
      setUser(res.data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, FrontendImage, setFrontendImage, backend, setBackendImage , selectedImage, setSelectedImage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};