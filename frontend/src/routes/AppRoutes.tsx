import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "../pages/Landing/LandingPage";
import ReportIssue from "../pages/Citizen/ReportIssue";
import ComplaintResult from "../pages/Citizen/ComplaintResult";
import TrackComplaint from "../pages/Citizen/TrackComplaint";

import DashboardHome from "../pages/Dashboard/DashboardHome";
import ComplaintDetails from "../pages/Dashboard/ComplaintDetails";

import Login from "../pages/Auth/Login";
import ProtectedRoute from "../pages/Auth/ProtectedRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <ReportIssue />
            </ProtectedRoute>
          }
        />

        <Route
          path="/result/:complaintId"
          element={
            <ProtectedRoute>
              <ComplaintResult />
            </ProtectedRoute>
          }
        />

        <Route
          path="/track"
          element={
            <ProtectedRoute>
              <TrackComplaint />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/complaint/:complaintId"
          element={
            <ProtectedRoute>
              <ComplaintDetails />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}