import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import LateArrivalForm from "./components/LateArrivalForm";
import { StudentManager } from "./components/StudentManager";
import GroupManager from "./components/GroupManager";
import { StatsDashboard } from "./components/StatsDashboard";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProtectedRoute from "./components/ProtectedRoute";
import Unauthorized from "./pages/Unauthorized";
import { useSchoolStore } from "./store/useSchoolStore";
import "./App.css";

function App() {
  const getCurrentUser = useSchoolStore(s => s.getCurrentUser);
  const currentUser = useSchoolStore(s => s.currentUser);

  useEffect(() => {
    getCurrentUser();
  }, [getCurrentUser]);

  // Si no hay usuario autenticado, mostrar solo las rutas de auth
  if (!currentUser) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <NavBar />
        <main className="py-6">
          <Routes>
            <Route path="/" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route
              path="/late"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
                    <h2 className="text-xl font-semibold mb-4">
                      Registrar llegada tarde
                    </h2>
                    <LateArrivalForm />
                  </div>
                </ProtectedRoute>
              }
            />
            <Route path="/students" element={
              <ProtectedRoute requiredRole="teacher">
                <StudentManager />
              </ProtectedRoute>
            } />
            <Route path="/groups" element={
              <ProtectedRoute requiredRole="teacher">
                <GroupManager />
              </ProtectedRoute>
            } />
            <Route path="/stats" element={
              <ProtectedRoute requiredRole="teacher">
                <StatsDashboard />
              </ProtectedRoute>
            } />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
