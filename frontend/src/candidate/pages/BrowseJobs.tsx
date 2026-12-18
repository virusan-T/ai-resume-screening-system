import { useMemo, useState } from "react";
import {
  Search, MapPin, BriefcaseBusiness, Bookmark, Filter,
  CheckCircle2, SlidersHorizontal
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Software Engineer",
    company: "TechSol Solutions",
    location: "Colombo",
    type: "Full-time",
    mode: "On-site",
    level: "Entry Level",
    salary: "LKR 150,000 - 250,000",
    skills: ["Java", "Spring Boot", "React", "PostgreSQL"],
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "InnovaTech",
    location: "Kandy",
    type: "Full-time",
    mode: "Hybrid",
    level: "Mid Level",
    salary: "LKR 180,000 - 300,000",
    skills: ["React", "Node.js", "TypeScript", "MongoDB"],
  },
  {
    id: 3,
    title: "Associate Software Engineer",
    company: "CloudWave",
    location: "Colombo",
    type: "Internship",
    mode: "Remote",
    level: "Entry Level",
    salary: "LKR 50,000 - 80,000",
    skills: ["Java", "HTML", "CSS", "JavaScript"],
  },
  {
    id: 4,
    title: "Backend Developer",
    company: "NextGen Technologies",
    location: "Galle",
    type: "Full-time",
    mode: "On-site",
    level: "Mid Level",
    salary: "LKR 150,000 - 220,000",
    skills: ["Java", "Spring Boot", "Docker", "SQL"],
  },
];

export default function BrowseJobs() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [jobType, setJobType] = useState("All");
  const [workMode, setWorkMode] = useState("All");
  const [level, setLevel] = useState("All");
  const [saved, setSaved] = useState<number[]>([]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        `${job.title} ${job.company} ${job.skills.join(" ")}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return (
        matchesSearch &&
        (location === "All Locations" || job.location === location) &&
        (jobType === "All" || job.type === jobType) &&
        (workMode === "All" || job.mode === workMode) &&
        (level === "All" || job.level === level)
      );
    });
  }, [search, location, jobType, workMode, level]);

  const toggleSaved = (id: number) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <h1 className="text-3xl font-bold text-gray-900">Browse Jobs</h1>
      <p className="mt-2 text-gray-500">
        Explore and apply for opportunities matching your career goals.
      </p>

      <div className="mt-7 flex flex-col gap-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-100 p-7 lg:flex-row lg:items-center">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-emerald-950">
            Find Your Next Opportunity
          </h2>
          <p className="mt-2 text-sm text-emerald-800">
            Discover exciting opportunities from trusted companies.
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400" size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job title, company or skill..."
              className="w-full rounded-lg border bg-white py-3 pl-10 pr-3 outline-none focus:border-emerald-500"
            />
          </div>

          <button className="rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">
            Search
          </button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-2xl border bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <Filter className="text-emerald-700" />
            <h2 className="text-lg font-bold">Filters</h2>
          </div>

          <FilterSelect label="Job Type" value={jobType} onChange={setJobType}
            options={["All", "Full-time", "Part-time", "Internship", "Contract"]} />

          <FilterSelect label="Work Mode" value={workMode} onChange={setWorkMode}
            options={["All", "On-site", "Remote", "Hybrid"]} />

          <FilterSelect label="Experience Level" value={level} onChange={setLevel}
            options={["All", "Entry Level", "Mid Level", "Senior Level"]} />

          <FilterSelect label="Location" value={location} onChange={setLocation}
            options={["All Locations", "Colombo", "Kandy", "Galle"]} />

          <button
            onClick={() => {
              setJobType("All");
              setWorkMode("All");
              setLevel("All");
              setLocation("All Locations");
              setSearch("");
            }}
            className="mt-5 w-full rounded-lg border border-emerald-600 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            Clear All Filters
          </button>
        </aside>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              {filteredJobs.length} Jobs Found
            </h2>
            <SlidersHorizontal className="text-emerald-700" />
          </div>

          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div key={job.id} className="rounded-2xl border bg-white p-5 shadow-sm transition hover:border-emerald-300">
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                    <p className="mt-1 font-medium text-emerald-700">{job.company}</p>

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1"><MapPin size={15}/>{job.location}</span>
                      <span className="flex items-center gap-1"><BriefcaseBusiness size={15}/>{job.type}</span>
                      <span>{job.mode}</span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-700">{job.salary}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span key={skill} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 md:flex-col md:items-end">
                    <button onClick={() => toggleSaved(job.id)}
                      className="rounded-lg border border-emerald-600 p-2 text-emerald-700 hover:bg-emerald-50">
                      <Bookmark size={19} fill={saved.includes(job.id) ? "currentColor" : "none"} />
                    </button>

                    <button onClick={() => alert("Job details will be available soon.")}
                      className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredJobs.length === 0 && (
              <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                No jobs match your search.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  );
}