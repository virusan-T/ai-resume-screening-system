import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CandidateLogin from "./candidate/pages/CandidateLogin";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/candidate/login" replace />} />

        <Route
          path="/candidate/login"
          element={<CandidateLogin />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;