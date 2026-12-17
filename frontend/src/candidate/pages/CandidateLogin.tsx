import {
  BrainCircuit,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  UserRound,
} from "lucide-react";

import CandidateLoginForm from "../components/CandidateLoginForm";

export default function CandidateLogin() {
  return (
    <div className="min-h-screen bg-[#f3faf6] flex items-center justify-center p-4 md:p-8">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl">

        {/* LEFT SECTION */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-12">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-green-600 p-3 rounded-xl">
              <BrainCircuit className="h-8 w-8 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900">
                AI Resume
              </h1>
              <p className="text-sm text-slate-600">
                Screening System
              </p>
            </div>
          </div>

          {/* Welcome content */}
          <div className="space-y-6">

            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <UserRound className="h-4 w-4 text-green-600" />
              <span className="text-sm font-semibold text-green-700">
                Candidate Portal
              </span>
            </div>

            <div>
              <h2 className="text-4xl font-bold leading-tight text-slate-900">
                Welcome back!
                <br />
                Find your next
                <span className="text-green-600"> opportunity.</span>
              </h2>

              <p className="mt-4 text-slate-600 text-lg leading-relaxed">
                Discover opportunities that match your skills.
                Upload your resume and let AI help you showcase
                your potential.
              </p>
            </div>

            {/* Feature cards */}
            <div className="space-y-4">

              <div className="flex items-center gap-4 bg-white/80 p-4 rounded-2xl">
                <div className="bg-green-100 p-3 rounded-xl">
                  <BriefcaseBusiness className="h-6 w-6 text-green-700" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    Discover opportunities
                  </h3>
                  <p className="text-sm text-slate-500">
                    Find jobs that match your skills.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/80 p-4 rounded-2xl">
                <div className="bg-emerald-100 p-3 rounded-xl">
                  <FileText className="h-6 w-6 text-emerald-700" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800">
                    AI-powered resume analysis
                  </h3>
                  <p className="text-sm text-slate-500">
                    Understand your resume strengths.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            Your career journey starts here.
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

          <div className="w-full max-w-md space-y-8">

            {/* Mobile logo */}
            <div className="flex lg:hidden items-center gap-3">
              <div className="bg-green-600 p-2 rounded-xl">
                <BrainCircuit className="h-7 w-7 text-white" />
              </div>

              <div>
                <h1 className="font-bold text-slate-900">
                  AI Resume
                </h1>
                <p className="text-xs text-slate-500">
                  Screening System
                </p>
              </div>
            </div>

            {/* Heading */}
            <div>
              <div className="inline-flex items-center gap-2 text-green-700 bg-green-50 px-3 py-1.5 rounded-full text-sm font-medium mb-5">
                <UserRound className="h-4 w-4" />
                Candidate Login
              </div>

              <h2 className="text-3xl font-bold text-slate-900">
                Welcome back
              </h2>

              <p className="text-slate-500 mt-2">
                Please enter your details to access your account.
              </p>
            </div>

            {/* Login form */}
            <CandidateLoginForm />

            {/* Security message */}
            <p className="text-center text-xs text-slate-400">
              Your information is protected and securely managed.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}