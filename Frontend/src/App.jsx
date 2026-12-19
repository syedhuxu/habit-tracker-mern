/* eslint-disable no-unused-vars */
import React from "react";
import AppRoutes from "./AppRoutes";
import { AuthProvider } from "./features/auth/Auth.context";
import "./global.scss";
const App = () => {
  return (
    <>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </>
  );
};

export default App;
