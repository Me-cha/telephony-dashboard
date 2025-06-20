import React, { useState, useContext } from "react";
import CustomLoader from "./components/custom/CustomLoader";
import CustomSnackbar from "./components/custom/CustomSnackbar";
import { HookContext } from "./context/hookContext.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import CustomerDashboard from "./pages/CustomerDashboard.jsx";
import AgentManagement from "./pages/AgentManagement.jsx";
import AgentForm from "./pages/AgentForm.jsx";
import CustomerManagement from "./pages/CustomerManagement.jsx";
import PromptsManagement from "./pages/PromptsManagement.jsx";
import BlogsPage from "./pages/BlogsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";
import { Routes, Route } from "react-router-dom";

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { showLoader, showSnackbar, setShowSnackbar, status, message } =
    useContext(HookContext);
  return (
    <>
      <div className="App">
        <CustomLoader open={showLoader} />
        <CustomSnackbar
          open={showSnackbar}
          message={message}
          status={status}
          onClose={() => setShowSnackbar(false)}
        />

        <AuthenticatedRoutes
          isLoginOpen={isLoginOpen}
          setIsLoginOpen={setIsLoginOpen}
        />
      </div>
    </>
  );
}

function AuthenticatedRoutes({ isLoginOpen, setIsLoginOpen }) {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/agents" element={<AgentManagement />} />
        <Route path="/agents/new" element={<AgentForm />} />
        <Route path="/agents/edit/:id" element={<AgentForm />} />
        <Route path="/customers" element={<CustomerManagement />} />
        <Route path="/prompts" element={<PromptsManagement />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
