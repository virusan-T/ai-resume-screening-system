import {
  LayoutDashboard,
  User,
  FileText,
  BriefcaseBusiness,
  Sparkles,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface CandidateSidebarProps {
  onNavigate?: () => void;
}

const navigation = [
  { name: "Dashboard", path: "/candidate/dashboard", icon: LayoutDashboard },
  { name: "My Profile", path: "/candidate/profile", icon: User },
  { name: "My Resumes", path: "/candidate/resumes", icon: FileText },
  { name: "Browse Jobs", path: "/candidate/browse-jobs", icon: BriefcaseBusiness },
  { name: "Recommended Jobs", path: "/candidate/recommended-jobs", icon: Sparkles },
  { name: "My Applications", path: "/candidate/my-applications", icon: FileText },
  { name: "Notifications", path: "/candidate/notifications", icon: Bell },
  { name: "Settings", path: "/candidate/settings", icon: Settings },
];

export default function CandidateSidebar({
  onNavigate,
}: CandidateSidebarProps) {
  return (
    <aside className="flex h-full w-64 flex-col bg-[#004d38] text-white">

      {/* Logo */}
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-400">
          <Sparkles size={25} className="text-green-950" />
        </div>

        <h1 className="text-sm font-bold leading-tight">
          AI Resume
          <br />
          Screening System
        </h1>
      </div>

      {/* Portal title */}
      <div className="px-6 pb-4 pt-8">
        <h2 className="text-lg font-bold">Candidate Portal</h2>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-3">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/candidate/dashboard"}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-green-200 text-green-950 shadow-sm"
                    : "text-green-50 hover:bg-white/10"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>

              {item.name === "Notifications" && (
                <span className="ml-auto rounded-full bg-green-400 px-2 py-0.5 text-xs font-bold text-green-950">
                  3
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-white/10 p-4">
        <button
          onClick={() => {
            // We will implement logout functionality later.
          }}
          className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/10"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}