import { useState } from "react";
import { X } from "lucide-react";
import { Outlet } from "react-router-dom";

import CandidateSidebar from "../components/CandidateSidebar";
import CandidateNavbar from "../components/CandidateNavbar";

export default function CandidateLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7f9fb]">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <CandidateSidebar
          onNavigate={() => setSidebarOpen(false)}
        />

        {/* Mobile close button */}
        {sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute right-3 top-6 text-white lg:hidden"
          >
            <X size={22} />
          </button>
        )}
      </div>

      {/* Main content */}
      <main className="min-h-screen lg:ml-64">

        {/* Common navbar */}
        <CandidateNavbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Individual page content */}
        <div className="p-5 md:p-8">
          <Outlet />
        </div>

      </main>
    </div>
  );
}