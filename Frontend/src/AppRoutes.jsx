import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import HabitFeed from "./features/habits/pages/HabitFeed";
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HabitFeed />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-habit" element={<h1>Create Habits Page</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
