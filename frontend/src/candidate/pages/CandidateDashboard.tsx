import {
  FileText,
  CalendarDays,
  Users,
  Bookmark,
  Sparkles,
  CheckCircle,
  MapPin,
  Clock,
  ArrowRight,
  Upload,
  Search,
  Zap,
  Code,
  Building2,
} from "lucide-react";

const applications = [
  {
    title: "Software Engineer",
    company: "TechNova Solutions",
    date: "Dec 15, 2026",
    status: "Shortlisted",
  },
  {
    title: "Frontend Developer",
    company: "InnoSoft Technologies",
    date: "Dec 10, 2026",
    status: "Under Review",
  },
  {
    title: "Java Developer",
    company: "CodeBase Pvt Ltd",
    date: "Dec 05, 2026",
    status: "Interview",
  },
];

const jobs = [
  {
    title: "Software Engineer",
    company: "TechNova Solutions",
    location: "Remote",
    type: "Full-time",
    match: 92,
    skills: ["Java", "Spring Boot", "React", "PostgreSQL"],
  },
  {
    title: "Full Stack Developer",
    company: "InnoSoft Technologies",
    location: "Colombo, LK",
    type: "Full-time",
    match: 88,
    skills: ["React", "TypeScript", "Node.js", "MongoDB"],
  },
];

const statistics = [
  {
    title: "Total Applications",
    value: "12",
    icon: FileText,
    color: "bg-green-50 text-green-700",
  },
  {
    title: "Interviews",
    value: "2",
    icon: CalendarDays,
    color: "bg-sky-50 text-sky-700",
  },
  {
    title: "Shortlisted",
    value: "4",
    icon: Users,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Saved Jobs",
    value: "6",
    icon: Bookmark,
    color: "bg-purple-50 text-purple-700",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Shortlisted: "bg-green-100 text-green-700",
    "Under Review": "bg-amber-100 text-amber-700",
    Interview: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

export default function CandidateDashboard() {
  return (
    <div className="space-y-6">

      {/* Welcome */}
      <section>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Welcome back, Virusan! 👋
        </h1>

        <p className="mt-2 text-sm text-gray-500 md:text-base">
          Track your applications, manage your resume, and discover new
          opportunities.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${item.color}`}
              >
                <Icon size={28} />
              </div>

              <div>
                <h2 className="text-3xl font-bold">{item.value}</h2>
                <p className="mt-1 text-sm text-gray-600">{item.title}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Resume Analysis and Recommended Jobs */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">

        {/* Resume Analysis */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-5">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <FileText className="text-green-700" size={21} />
              Resume Analysis
            </h2>

            <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
              <CheckCircle size={14} />
              Completed
            </span>
          </div>

          <div className="rounded-xl border border-gray-100 p-4">

            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  <FileText size={28} />
                </div>

                <div>
                  <h3 className="text-sm font-bold">
                    Software Engineer Resume.pdf
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Uploaded on Dec 17, 2026
                  </p>
                </div>
              </div>

              {/* Resume Score */}
              <div
                className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
                style={{
                  background:
                    "conic-gradient(#22c55e 0% 87%, #e5e7eb 87% 100%)",
                }}
              >
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-2xl font-bold">87%</span>
                  <span className="text-[10px] text-gray-500">
                    Resume Score
                  </span>
                </div>
              </div>

            </div>

            <div className="mt-5 border-t border-gray-100 pt-5">
              <h3 className="mb-3 text-sm font-bold">Extracted Skills</h3>

              <div className="flex flex-wrap gap-2">
                {[
                  "Java",
                  "Spring Boot",
                  "React",
                  "TypeScript",
                  "PostgreSQL",
                  "Docker",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-medium text-gray-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Jobs */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-7">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Sparkles size={21} className="text-green-700" />
              Recommended Jobs for You
            </h2>

            <button className="flex items-center gap-1 text-sm font-semibold hover:text-green-700">
              View All <ArrowRight size={17} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {jobs.map((job, index) => (
              <div
                key={job.title}
                className="rounded-xl border border-gray-200 p-4 transition hover:border-green-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">

                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                        index === 0
                          ? "bg-green-50 text-green-700"
                          : "bg-sky-50 text-sky-700"
                      }`}
                    >
                      {index === 0 ? (
                        <Code size={24} />
                      ) : (
                        <Building2 size={24} />
                      )}
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">{job.title}</h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-green-100 px-2 py-1 text-[11px] font-bold text-green-700">
                    {job.match}% Match
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {job.type}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-2">
                  <button className="flex-1 rounded-lg border border-gray-300 px-2 py-2 text-xs font-semibold transition hover:bg-gray-50">
                    View Details
                  </button>

                  <button className="flex-1 rounded-lg bg-green-700 px-2 py-2 text-xs font-semibold text-white transition hover:bg-green-800">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Recent Applications and Quick Actions */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">

        {/* Recent Applications */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-8">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <FileText size={21} className="text-green-700" />
              Recent Applications
            </h2>

            <button className="flex items-center gap-1 text-sm font-semibold hover:text-green-700">
              View All <ArrowRight size={17} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">

              <thead>
                <tr className="bg-gray-50 text-xs text-gray-600">
                  <th className="rounded-l-lg px-4 py-3">Job Title</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Applied Date</th>
                  <th className="rounded-r-lg px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((application) => (
                  <tr
                    key={application.title}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <td className="px-4 py-4 font-semibold">
                      {application.title}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {application.company}
                    </td>

                    <td className="px-4 py-4 text-gray-600">
                      {application.date}
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={application.status} />
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-4">

          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">
            <Zap size={21} className="text-green-700" />
            Quick Actions
          </h2>

          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
              <Upload size={20} className="shrink-0 text-green-700" />
              <div>
                <p className="text-sm font-semibold">Keep your resume updated</p>
                <p className="mt-1 text-xs text-gray-600">
                  A current resume helps improve your job matches.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-sky-50 p-4">
              <Search size={20} className="shrink-0 text-sky-700" />
              <div>
                <p className="text-sm font-semibold">Explore recommended jobs</p>
                <p className="mt-1 text-xs text-gray-600">
                  Review roles matched to your listed skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}