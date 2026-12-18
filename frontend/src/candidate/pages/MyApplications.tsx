import { useMemo, useState } from "react";
import {
  BriefcaseBusiness, Clock, CheckCircle2, XCircle,
  Search, Eye, Download
} from "lucide-react";

type Status = "Pending" | "Shortlisted" | "Rejected";

const initialApplications = [
  { id: 1, title: "Software Engineer", company: "Google", date: "2026-12-10", status: "Shortlisted" as Status, location: "Colombo" },
  { id: 2, title: "Data Analyst", company: "Microsoft", date: "2026-12-08", status: "Pending" as Status, location: "Colombo" },
  { id: 3, title: "UI/UX Designer", company: "Figma", date: "2026-12-05", status: "Shortlisted" as Status, location: "Remote" },
  { id: 4, title: "Backend Developer", company: "IBM", date: "2026-12-01", status: "Rejected" as Status, location: "Kandy" },
  { id: 5, title: "Cloud Engineer", company: "AWS", date: "2026-11-28", status: "Pending" as Status, location: "Colombo" },
];

export default function MyApplications() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => applications.filter((app) => {
    const matchesSearch = `${app.title} ${app.company}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (status === "All" || app.status === status);
  }), [applications, search, status]);

  const counts = {
    total: applications.length,
    pending: applications.filter((a) => a.status === "Pending").length,
    shortlisted: applications.filter((a) => a.status === "Shortlisted").length,
    rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  const withdraw = (id: number) => {
    if (window.confirm("Are you sure you want to withdraw this application?")) {
      setApplications((prev) => prev.filter((app) => app.id !== id));
    }
  };

  const statusClass = (value: Status) => ({
    Pending: "bg-amber-50 text-amber-700",
    Shortlisted: "bg-emerald-50 text-emerald-700",
    Rejected: "bg-red-50 text-red-700",
  }[value]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
      <p className="mt-2 text-gray-500">Track and manage your job applications.</p>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Total Applications" value={counts.total} icon={<BriefcaseBusiness/>} color="emerald"/>
        <Stat title="Pending" value={counts.pending} icon={<Clock/>} color="amber"/>
        <Stat title="Shortlisted" value={counts.shortlisted} icon={<CheckCircle2/>} color="green"/>
        <Stat title="Rejected" value={counts.rejected} icon={<XCircle/>} color="red"/>
      </div>

      <div className="mt-7 rounded-2xl border bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b p-5 md:flex-row md:items-center">
          <h2 className="text-xl font-bold">Applications ({filtered.length})</h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={18}/>
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applications..."
                className="rounded-lg border py-2.5 pl-10 pr-3 outline-none focus:border-emerald-500"/>
            </div>

            <select value={status} onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border px-4 py-2.5 outline-none">
              <option>All</option>
              <option>Pending</option>
              <option>Shortlisted</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-emerald-50 text-emerald-900">
              <tr>
                <th className="rounded-l-lg p-4">Job Title</th>
                <th className="p-4">Company</th>
                <th className="p-4">Applied Date</th>
                <th className="p-4">Status</th>
                <th className="rounded-r-lg p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((app) => (
                <tr key={app.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 font-semibold text-gray-900">{app.title}</td>
                  <td className="p-4 text-gray-600">{app.company}</td>
                  <td className="p-4 text-gray-600">{app.date}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => alert(`Application at ${app.company}`)}
                        className="rounded-lg border border-emerald-600 p-2 text-emerald-700">
                        <Eye size={16}/>
                      </button>

                      {app.status !== "Rejected" && (
                        <button onClick={() => withdraw(app.id)}
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600">
                          Withdraw
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <p className="p-10 text-center text-gray-500">No applications found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ title, value, icon, color }: {
  title: string; value: number; icon: React.ReactNode; color: string;
}) {
  const colors: Record<string, string> = {
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    green: "bg-green-50 text-green-700",
    red: "bg-red-50 text-red-700",
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className={`mb-4 inline-flex rounded-xl p-3 ${colors[color]}`}>{icon}</div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}