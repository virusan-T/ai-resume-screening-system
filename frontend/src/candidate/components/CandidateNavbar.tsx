import { Bell, Search, ChevronDown } from "lucide-react";

interface CandidateNavbarProps {
  onMenuClick: () => void;
}

export default function CandidateNavbar({
  onMenuClick,
}: CandidateNavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-gray-200 bg-white px-5 md:px-8">

      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="text-gray-700 lg:hidden"
      >
        ☰
      </button>

      {/* Search */}
      <div className="relative hidden max-w-md flex-1 md:block">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search jobs, companies, or skills..."
          className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">

        {/* Notifications */}
        <button className="relative text-gray-600 hover:text-green-700">
          <Bell size={23} />

          <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
        </button>

        <div className="hidden h-8 w-px bg-gray-200 sm:block" />

        {/* Candidate profile */}
        <button className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-800">
            V
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-bold">
              Virusan Thavanathan
            </p>

            <p className="text-xs text-gray-500">
              Candidate
            </p>
          </div>

          <ChevronDown
            size={18}
            className="hidden text-gray-500 sm:block"
          />

        </button>
      </div>
    </header>
  );
}