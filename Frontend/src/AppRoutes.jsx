import { BrowserRouter, Routes, Route } from "react-router-dom";
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route path="/register" element={<h1>Register Page</h1>} />
        <Route path="/create-habit" element={<h1>Create Habits Page</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
