/* eslint-disable no-unused-vars */
import { useContext } from "react";
import { AuthContext } from "../Auth.context";
import { login, register, logout } from "../services/auth.api";
import { useNavigate } from "react-router-dom";
//Custom Hook Layer – Authentication ka logic manage karna.
export const useAuth = () => {
  const navigate = useNavigate();
  const context = useContext(AuthContext);

  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async (email, password) => {
    setLoading(true);

    try {
      const response = await login(email, password);
      setUser(response.user);

      localStorage.setItem("user", JSON.stringify(response.user));
      console.log(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (username, email, password) => {
    setLoading(true);

    try {
      const response = await register(username, email, password);
      setUser(response.user);

      localStorage.setItem("user", JSON.stringify(response.user));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);

    try {
      await logout();
      localStorage.removeItem("user");
      setUser(null); // <-- Clears React AuthContext state so PublicRoute allows /login
      navigate("/login", { replace: true });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return { user, loading, handleLogin, handleRegister, handleLogout };
};
