import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SearchDoctors from "./pages/SearchDoctors";
import AddDoctor from "./pages/AddDoctor";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setCurrentUser(null);
  };

  return (
    <>
      <Navbar currentUser={currentUser} onLogout={handleLogout} />

      <Routes>
        {/* 🔓 PUBLIC ROUTES */}
        <Route
          path="/login"
          element={
            currentUser ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />
          }
        />

        <Route
          path="/register"
          element={currentUser ? <Navigate to="/" replace /> : <Register />}
        />

        {/* 🔐 PROTECTED ROUTES */}
        <Route
          path="/"
          element={
            <PrivateRoute currentUser={currentUser}>
              <SearchDoctors />
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/add-doctor"
          element={
            <PrivateRoute currentUser={currentUser} requireAdmin={true}>
              <AddDoctor />
            </PrivateRoute>
          }
        />

        {/* 🔁 FALLBACK */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
