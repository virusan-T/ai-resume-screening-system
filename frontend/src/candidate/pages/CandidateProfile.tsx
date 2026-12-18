import { useState } from "react";
import {
  UserRound,
  GraduationCap,
  BriefcaseBusiness,
  Link as LinkIcon,
  Heart,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Camera,
  CheckCircle2,
  Save,
  X,
  Plus,
  Trash2,
} from "lucide-react";

type TabType =
  | "personal"
  | "education"
  | "experience"
  | "skills"
  | "preferences";

interface Education {
  degree: string;
  institution: string;
  field: string;
  startYear: string;
  endYear: string;
}

interface Experience {
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

const initialProfile = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  phone: "+94 77 123 4567",
  dateOfBirth: "2000-03-10",
  gender: "Male",
  location: "Colombo, Sri Lanka",
  linkedin: "https://www.linkedin.com/in/johndoe",
  summary:
    "A passionate software engineer with experience in full-stack development, problem solving and building scalable web applications.",
};

const initialEducation: Education[] = [
  {
    degree: "Bachelor of Science",
    institution: "University of Moratuwa",
    field: "Computer Science and Engineering",
    startYear: "2022",
    endYear: "2026",
  },
];

const initialExperience: Experience[] = [
  {
    position: "Software Engineering Intern",
    company: "ABC Technologies",
    startDate: "2025-06",
    endDate: "2025-12",
    description:
      "Worked on web application development using React, Spring Boot and PostgreSQL.",
  },
];

const initialSkills = [
  "Java",
  "React",
  "TypeScript",
  "Spring Boot",
  "PostgreSQL",
  "Python",
  "Git",
];

const initialPreferences = {
  jobTitle: "Software Engineer",
  jobType: "Full-time",
  workMode: "Hybrid",
  expectedSalary: "150000",
  preferredLocation: "Colombo",
  availability: "Immediately",
};

const tabs = [
  { id: "personal", label: "Personal Information", icon: UserRound },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Work Experience", icon: BriefcaseBusiness },
  { id: "skills", label: "Skills", icon: LinkIcon },
  { id: "preferences", label: "Career Preferences", icon: Heart },
];

export default function CandidateProfile() {
  const [activeTab, setActiveTab] = useState<TabType>("personal");

  const [profile, setProfile] = useState(initialProfile);
  const [education, setEducation] = useState(initialEducation);
  const [experience, setExperience] = useState(initialExperience);
  const [skills, setSkills] = useState(initialSkills);
  const [preferences, setPreferences] = useState(initialPreferences);

  const [newSkill, setNewSkill] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  const updateProfile = (field: keyof typeof profile, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleCancel = () => {
    setProfile({ ...initialProfile });
    setEducation([...initialEducation]);
    setExperience([...initialExperience]);
    setSkills([...initialSkills]);
    setPreferences({ ...initialPreferences });
    setSavedMessage("");
  };

  const handleSave = () => {
    console.log("Profile:", profile);
    console.log("Education:", education);
    console.log("Experience:", experience);
    console.log("Skills:", skills);
    console.log("Preferences:", preferences);

    setSavedMessage("Profile saved successfully!");

    setTimeout(() => setSavedMessage(""), 3000);
  };

  const addSkill = () => {
    const value = newSkill.trim();

    if (
      value &&
      !skills.some((skill) => skill.toLowerCase() === value.toLowerCase())
    ) {
      setSkills((prev) => [...prev, value]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((item) => item !== skill));
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        degree: "",
        institution: "",
        field: "",
        startYear: "",
        endYear: "",
      },
    ]);
  };

  const addExperience = () => {
    setExperience((prev) => [
      ...prev,
      {
        position: "",
        company: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const renderPersonalInformation = () => (
    <div>
      <h2 className="mb-6 text-xl font-bold text-gray-900">
        Personal Information
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>First Name *</label>
          <input
            className={inputClass}
            value={profile.firstName}
            onChange={(e) => updateProfile("firstName", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Last Name *</label>
          <input
            className={inputClass}
            value={profile.lastName}
            onChange={(e) => updateProfile("lastName", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Email Address *</label>
          <div className="relative">
            <input
              type="email"
              className={`${inputClass} pr-28`}
              value={profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
            />
            <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-xs font-semibold text-emerald-600">
              <CheckCircle2 size={15} />
              Verified
            </span>
          </div>
        </div>

        <div>
          <label className={labelClass}>Phone Number *</label>
          <input
            className={inputClass}
            value={profile.phone}
            onChange={(e) => updateProfile("phone", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Date of Birth</label>
          <input
            type="date"
            className={inputClass}
            value={profile.dateOfBirth}
            onChange={(e) => updateProfile("dateOfBirth", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>Gender</label>
          <select
            className={inputClass}
            value={profile.gender}
            onChange={(e) => updateProfile("gender", e.target.value)}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Prefer not to say</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Location *</label>
          <input
            className={inputClass}
            value={profile.location}
            onChange={(e) => updateProfile("location", e.target.value)}
          />
        </div>

        <div>
          <label className={labelClass}>LinkedIn Profile</label>
          <input
            className={inputClass}
            value={profile.linkedin}
            onChange={(e) => updateProfile("linkedin", e.target.value)}
          />
        </div>
      </div>

      <div className="mt-6">
        <label className={labelClass}>Professional Summary</label>
        <textarea
          rows={4}
          maxLength={500}
          className={inputClass}
          value={profile.summary}
          onChange={(e) => updateProfile("summary", e.target.value)}
          placeholder="Write your professional summary..."
        />
        <p className="mt-1 text-right text-xs text-gray-400">
          {profile.summary.length} / 500
        </p>
      </div>
    </div>
  );

  const renderEducation = () => (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Education</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add your academic qualifications.
          </p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus size={17} />
          Add Education
        </button>
      </div>

      {education.map((item, index) => (
        <div key={index} className="mb-5 rounded-xl border border-gray-200 p-5">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              Education #{index + 1}
            </h3>

            <button
              onClick={() =>
                setEducation((prev) => prev.filter((_, i) => i !== index))
              }
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {(
              [
                ["degree", "Degree"],
                ["institution", "Institution"],
                ["field", "Field of Study"],
                ["startYear", "Start Year"],
                ["endYear", "End Year"],
              ] as const
            ).map(([field, label]) => (
              <div key={field}>
                <label className={labelClass}>{label}</label>
                <input
                  className={inputClass}
                  value={item[field]}
                  onChange={(e) =>
                    setEducation((prev) =>
                      prev.map((entry, i) =>
                        i === index
                          ? { ...entry, [field]: e.target.value }
                          : entry
                      )
                    )
                  }
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {education.length === 0 && (
        <p className="rounded-lg bg-gray-50 p-8 text-center text-gray-500">
          No education details added yet.
        </p>
      )}
    </div>
  );

  const renderExperience = () => (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Work Experience</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add your previous employment details.
          </p>
        </div>

        <button
          onClick={addExperience}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus size={17} />
          Add Experience
        </button>
      </div>

      {experience.map((item, index) => (
        <div key={index} className="mb-5 rounded-xl border border-gray-200 p-5">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              Experience #{index + 1}
            </h3>

            <button
              onClick={() =>
                setExperience((prev) => prev.filter((_, i) => i !== index))
              }
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelClass}>Job Position</label>
              <input
                className={inputClass}
                value={item.position}
                onChange={(e) =>
                  setExperience((prev) =>
                    prev.map((entry, i) =>
                      i === index
                        ? { ...entry, position: e.target.value }
                        : entry
                    )
                  )
                }
              />
            </div>

            <div>
              <label className={labelClass}>Company</label>
              <input
                className={inputClass}
                value={item.company}
                onChange={(e) =>
                  setExperience((prev) =>
                    prev.map((entry, i) =>
                      i === index
                        ? { ...entry, company: e.target.value }
                        : entry
                    )
                  )
                }
              />
            </div>

            <div>
              <label className={labelClass}>Start Date</label>
              <input
                type="month"
                className={inputClass}
                value={item.startDate}
                onChange={(e) =>
                  setExperience((prev) =>
                    prev.map((entry, i) =>
                      i === index
                        ? { ...entry, startDate: e.target.value }
                        : entry
                    )
                  )
                }
              />
            </div>

            <div>
              <label className={labelClass}>End Date</label>
              <input
                type="month"
                className={inputClass}
                value={item.endDate}
                onChange={(e) =>
                  setExperience((prev) =>
                    prev.map((entry, i) =>
                      i === index
                        ? { ...entry, endDate: e.target.value }
                        : entry
                    )
                  )
                }
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>
              <textarea
                rows={3}
                className={inputClass}
                value={item.description}
                onChange={(e) =>
                  setExperience((prev) =>
                    prev.map((entry, i) =>
                      i === index
                        ? { ...entry, description: e.target.value }
                        : entry
                    )
                  )
                }
              />
            </div>
          </div>
        </div>
      ))}

      {experience.length === 0 && (
        <p className="rounded-lg bg-gray-50 p-8 text-center text-gray-500">
          No work experience added yet.
        </p>
      )}
    </div>
  );

  const renderSkills = () => (
    <div>
      <h2 className="text-xl font-bold text-gray-900">Skills</h2>
      <p className="mb-6 mt-1 text-sm text-gray-500">
        Add your technical and professional skills.
      </p>

      <div className="mb-6 flex gap-3">
        <input
          className={inputClass}
          placeholder="Enter a skill (e.g. Java)"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addSkill();
          }}
        />

        <button
          onClick={addSkill}
          className="flex shrink-0 items-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus size={17} />
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700"
          >
            {skill}
            <button
              onClick={() => removeSkill(skill)}
              className="text-emerald-500 hover:text-red-500"
              aria-label={`Remove ${skill}`}
            >
              <X size={15} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );

  const renderPreferences = () => (
    <div>
      <h2 className="text-xl font-bold text-gray-900">Career Preferences</h2>
      <p className="mb-6 mt-1 text-sm text-gray-500">
        Tell us what opportunities you are looking for.
      </p>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>Preferred Job Title</label>
          <input
            className={inputClass}
            value={preferences.jobTitle}
            onChange={(e) =>
              setPreferences({ ...preferences, jobTitle: e.target.value })
            }
          />
        </div>

        <div>
          <label className={labelClass}>Job Type</label>
          <select
            className={inputClass}
            value={preferences.jobType}
            onChange={(e) =>
              setPreferences({ ...preferences, jobType: e.target.value })
            }
          >
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Contract</option>
            <option>Freelance</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Work Mode</label>
          <select
            className={inputClass}
            value={preferences.workMode}
            onChange={(e) =>
              setPreferences({ ...preferences, workMode: e.target.value })
            }
          >
            <option>On-site</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Expected Monthly Salary (LKR)</label>
          <input
            type="number"
            className={inputClass}
            value={preferences.expectedSalary}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                expectedSalary: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className={labelClass}>Preferred Location</label>
          <input
            className={inputClass}
            value={preferences.preferredLocation}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                preferredLocation: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className={labelClass}>Availability</label>
          <select
            className={inputClass}
            value={preferences.availability}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                availability: e.target.value,
              })
            }
          >
            <option>Immediately</option>
            <option>Within 2 weeks</option>
            <option>Within 1 month</option>
            <option>Not currently available</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderActiveTab = () => {
    switch (activeTab) {
      case "personal":
        return renderPersonalInformation();
      case "education":
        return renderEducation();
      case "experience":
        return renderExperience();
      case "skills":
        return renderSkills();
      case "preferences":
        return renderPreferences();
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-2 text-sm text-gray-500 md:text-base">
          Manage your personal information, contact details and career
          preferences.
        </p>
      </div>

      {/* Success Message */}
      {savedMessage && (
        <div className="mb-5 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
          <CheckCircle2 size={18} />
          {savedMessage}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[330px_minmax(0,1fr)]">
        {/* Profile Summary Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="relative h-40 bg-gradient-to-br from-emerald-300 via-emerald-400 to-emerald-600">
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
              <div className="relative">
                <img
                  src="https://i.pravatar.cc/160?img=12"
                  alt="Candidate profile"
                  className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-md"
                />

                <button
                  className="absolute bottom-1 right-0 rounded-full bg-emerald-600 p-2.5 text-white shadow-md hover:bg-emerald-700"
                  title="Change profile picture"
                >
                  <Camera size={17} />
                </button>
              </div>
            </div>
          </div>

          <div className="px-6 pb-7 pt-20 text-center">
            <h2 className="text-2xl font-bold text-gray-900">
              {profile.firstName} {profile.lastName}
            </h2>

            <p className="mt-1 text-sm text-gray-500">Candidate</p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-600">
              <CheckCircle2 size={17} />
              Verified
            </span>

            <div className="mt-8 space-y-5 text-left">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Mail className="shrink-0 text-emerald-600" size={20} />
                <span className="break-all">{profile.email}</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Phone className="shrink-0 text-emerald-600" size={20} />
                {profile.phone}
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <MapPin className="shrink-0 text-emerald-600" size={20} />
                {profile.location}
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-700">
                <CalendarDays className="shrink-0 text-emerald-600" size={20} />
                Joined on Jan 15, 2025
              </div>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Tabs */}
          <div className="overflow-x-auto border-b border-gray-200">
            <div className="flex min-w-max gap-1 p-3">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <Icon size={19} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-5 md:p-7">
            {renderActiveTab()}

            {/* Save and Cancel Buttons */}
            <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">
              <button
                onClick={handleCancel}
                className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                <X size={17} />
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
