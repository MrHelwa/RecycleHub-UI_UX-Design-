import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import RegistrationPage from "./components/RegistrationPage";
import ForgotPasswordPage from "./components/ForgotPasswordPage";
import IndividualDashboard from "./components/IndividualDashboard";
import SubmitPickupRequest from "./components/SubmitPickupRequest";
import RequestHistory from "./components/RequestHistory";
import IndividualEarnings from "./components/IndividualEarnings";
import IndividualProfile from "./components/IndividualProfile";
import AdminDashboard from "./components/AdminDashboard";
import ReviewRequests from "./components/ReviewRequests";
import AssignDriver from "./components/AssignDriver";
import ManageMaterials from "./components/ManageMaterials";
import Inventory from "./components/Inventory";
import AdminDrivers from "./components/AdminDrivers";
import AdminReports from "./components/AdminReports";
import AdminSettings from "./components/AdminSettings";
import DriverDashboard from "./components/DriverDashboard";
import CompletePickup from "./components/CompletePickup";
import DriverEarnings from "./components/DriverEarnings";
import DriverProfile from "./components/DriverProfile";
import DriverMyPickups from "./components/DriverMyPickups";

export default function App() {
  // Mock authentication state - in real app, this would come from auth context
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<
    "individual" | "admin" | "driver"
  >("individual");

  return (
    <Router>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <LoginPage
              setIsAuthenticated={setIsAuthenticated}
              setUserRole={setUserRole}
            />
          }
        />
        <Route
          path="/register"
          element={<RegistrationPage />}
        />
        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />

        {/* Individual routes */}
        <Route
          path="/individual/dashboard"
          element={<IndividualDashboard />}
        />
        <Route
          path="/individual/submit-request"
          element={<SubmitPickupRequest />}
        />
        <Route
          path="/individual/requests"
          element={<RequestHistory />}
        />
        <Route
          path="/individual/earnings"
          element={<IndividualEarnings />}
        />
        <Route
          path="/individual/profile"
          element={<IndividualProfile />}
        />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
        <Route
          path="/admin/review-requests"
          element={<ReviewRequests />}
        />
        <Route
          path="/admin/assign-driver"
          element={<AssignDriver />}
        />
        <Route
          path="/admin/materials"
          element={<ManageMaterials />}
        />
        <Route
          path="/admin/inventory"
          element={<Inventory />}
        />
        <Route
          path="/admin/drivers"
          element={<AdminDrivers />}
        />
        <Route
          path="/admin/reports"
          element={<AdminReports />}
        />
        <Route
          path="/admin/settings"
          element={<AdminSettings />}
        />

        {/* Driver routes */}
        <Route
          path="/driver/dashboard"
          element={<DriverDashboard />}
        />
        <Route
          path="/driver/pickups"
          element={<DriverMyPickups />}
        />
        <Route
          path="/driver/complete-pickup/:id"
          element={<CompletePickup />}
        />
        <Route
          path="/driver/earnings"
          element={<DriverEarnings />}
        />
        <Route
          path="/driver/profile"
          element={<DriverProfile />}
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}