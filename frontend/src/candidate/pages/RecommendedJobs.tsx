import { useState } from "react";
import {
  Sparkles, MapPin, BriefcaseBusiness, Bookmark,
  ArrowRight, CheckCircle2
} from "lucide-react";

const recommendations = [
  {
    id: 1,
    title: "Software Engineer",
    company: "TechLeaf Solutions",
    location: "Colombo",
    salary: "LKR 180,000 - 250,000",
    match: 95,
    skills: ["Java", "Spring Boot", "React", "SQL"],
    reason: "Strong match with your Java and React skills and software development experience.",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "InnovaSoft",
    location: "Colombo",
    salary: "LKR 200,000 - 300,000",
    match: 92,
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    reason: "Matches your full-stack development skills and preferred work environment.",
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "NextGen Technologies",
    location: "Kandy",
    salary: "LKR 150,000 - 220,000",
    match: 89,
    skills: ["Java", "Spring Boot", "PostgreSQL", "Git"],
    reason: "Aligned with your backend development experience and technical skills.",
  },
];

export default function RecommendedJobs() {
  const [saved, setSaved] = useState<number[]>([]);

  const toggleSaved = (id: number) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <h1 className="text-3xl font-bold text-gray-900">Recommended Jobs</h1>
      <p className="mt-2 text-gray-500">
        Personalized job opportunities based on your resume, skills and preferences.
      </p>

      <div className="mt-7 flex items-center gap-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-100 p-7">
        <div className="rounded-2xl bg-emerald-100 p-4 text-emerald-800">
          <Sparkles size={40} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-emerald-950">
            AI-Powered Job Recommendations
          </h2>
          <p className="mt-2 text-sm text-emerald-800">
            Discover jobs that align with your skills and career goals.
          </p>
        </div>
      </div>

      <div className="mb-5 mt-7 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
        <span className="text-sm text-gray-500">{recommendations.length} jobs found</span>
      </div>

      <div className="space-y-5">
        {recommendations.map((job) => (
          <div key={job.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="grid grid-cols-1 items-center gap-5 xl:grid-cols-[1fr_230px_1fr_auto]">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                <p className="mt-1 font-medium text-emerald-700">{job.company}</p>

                <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><MapPin size={15}/>{job.location}</span>
                  <span className="flex items-center gap-1"><BriefcaseBusiness size={15}/>Full-time</span>
                </div>

                <p className="mt-2 text-sm text-gray-600">{job.salary}</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-emerald-500 text-2xl font-bold text-emerald-700">
                  {job.match}%
                </div>
                <p className="mt-2 font-semibold text-emerald-700">Match</p>
              </div>

              <div className="rounded-xl bg-emerald-50 p-4">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <Sparkles size={17} /> Why this job?
                </div>
                <p className="mt-2 text-sm text-gray-600">{job.reason}</p>
              </div>

              <div className="flex gap-2 xl:flex-col">
                <button onClick={() => toggleSaved(job.id)}
                  className="rounded-lg border border-emerald-600 p-3 text-emerald-700">
                  <Bookmark fill={saved.includes(job.id) ? "currentColor" : "none"} />
                </button>

                <button onClick={() => alert("Application feature coming soon.")}
                  className="flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
                  Apply <ArrowRight size={16}/>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-gray-400">
        Match percentages are illustrative UI data, not actual AI analysis.
      </p>
    </div>
  );
}