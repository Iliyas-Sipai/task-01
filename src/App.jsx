import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./componet/ProtectedRoute";
import Navbar from "./componet/Navbar";

import LoginCopo from "./pages/LoginCopo";
import Tasks from "./pages/Tasks";
import CreateTask from "./pages/CreateTask";
import ManageTasks from "./pages/ManageTask";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-50 font-sans">
          <Navbar />
          <Routes>
            <Route path="/login" element={<LoginCopo />} />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Tasks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks/new"
              element={
                <ProtectedRoute>
                  <CreateTask />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks/manage"
              element={
                <ProtectedRoute>
                  <ManageTasks />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/tasks" replace />} />
          </Routes>
          <ToastContainer position="top-right" autoClose={2500} />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
