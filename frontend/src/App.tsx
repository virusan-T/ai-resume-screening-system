import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CandidateLogin from "./candidate/pages/CandidateLogin";
import CandidateLayout from "./candidate/layouts/CandidateLayout";
import CandidateDashboard from "./candidate/pages/CandidateDashboard";
import CandidateProfile from "./candidate/pages/CandidateProfile";
import CandidateResumes from "./candidate/pages/CandidateResumes";
import BrowseJobs from "./candidate/pages/BrowseJobs";
import RecommendedJobs from "./candidate/pages/RecommendedJobs";
import MyApplications from "./candidate/pages/MyApplications";
import CandidateNotifications from "./candidate/pages/CandidateNotifications";
import CandidateSettings from "./candidate/pages/CandidateSettings";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={<Navigate to="/candidate/login" replace />}
        />

        {/* Candidate Login */}
        <Route
          path="/candidate/login"
          element={<CandidateLogin />}
        />

        {/* Candidate Portal */}
        <Route path="/candidate" element={<CandidateLayout />}>

          {/* Dashboard */}
          <Route
            path="dashboard"
            element={<CandidateDashboard />}
          />

          {/* Add more candidate pages here */}
          <Route path="profile" element={<CandidateProfile />} />

          <Route path="resumes" element={<CandidateResumes />} />
          <Route path="browse-jobs" element={<BrowseJobs />} />
          <Route path="recommended-jobs" element={<RecommendedJobs />} />
          <Route path="my-applications" element={<MyApplications />} />
          <Route path="notifications" element={<CandidateNotifications />} />
          <Route path="settings" element={<CandidateSettings />} />
        </Route>

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/candidate/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;