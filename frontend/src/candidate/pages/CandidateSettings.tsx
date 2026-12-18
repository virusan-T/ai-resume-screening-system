import { useState } from "react";
import {
  UserRound, ShieldCheck, Bell, LockKeyhole,
  Eye, Save, X, Camera, CheckCircle2
} from "lucide-react";

export default function CandidateSettings() {
  const [activeSection, setActiveSection] = useState("Account");

  const [account, setAccount] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+94 77 123 4567",
    location: "Colombo, Sri Lanka",
    linkedin: "https://linkedin.com/in/johndoe",
  });

  const [preferences, setPreferences] = useState({
    jobAlerts: true,
    applicationUpdates: true,
    interviewReminders: true,
    systemUpdates: true,
    profileVisibility: true,
    dataUsage: true,
    twoFactor: false,
  });

  const [saved, setSaved] = useState(false);

  const sections = [
    { label: "Account", description: "Personal information", icon: UserRound },
    { label: "Security", description: "Password and authentication", icon: ShieldCheck },
    { label: "Notifications", description: "Job alerts and updates", icon: Bell },
    { label: "Privacy", description: "Data and visibility settings", icon: LockKeyhole },
  ];

  const toggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const saveSettings = () => {
    console.log("Account settings:", account);
    console.log("Preferences:", preferences);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      <p className="mt-2 text-gray-500">
        Manage your account, security, notifications and privacy preferences.
      </p>

      {saved && (
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
          <CheckCircle2 size={18}/> Settings saved successfully.
        </div>
      )}

      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="rounded-2xl border bg-white p-3 shadow-sm">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <button key={section.label}
                onClick={() => setActiveSection(section.label)}
                className={`mb-2 flex w-full items-center gap-3 rounded-xl p-4 text-left ${
                  activeSection === section.label
                    ? "bg-emerald-100 text-emerald-900"
                    : "text-gray-600 hover:bg-gray-50"
                }`}>
                <Icon size={22}/>
                <div>
                  <p className="font-semibold">{section.label}</p>
                  <p className="text-xs opacity-70">{section.description}</p>
                </div>
              </button>
            );
          })}
        </aside>

        <main className="space-y-5">
          {activeSection === "Account" && (
            <section className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">Account Information</h2>
              <p className="mt-1 text-sm text-gray-500">Update your personal details.</p>

              <div className="mt-6 flex items-center gap-5">
                <img src="https://i.pravatar.cc/120?img=12"
                  className="h-24 w-24 rounded-full object-cover" alt="Profile"/>
                <button className="flex items-center gap-2 rounded-lg border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-700">
                  <Camera size={16}/> Change Photo
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {([
                  ["firstName", "First Name"],
                  ["lastName", "Last Name"],
                  ["email", "Email Address"],
                  ["phone", "Phone Number"],
                  ["location", "Location"],
                  ["linkedin", "LinkedIn Profile"],
                ] as const).map(([key, label]) => (
                  <div key={key}>
                    <label className={labelClass}>{label}</label>
                    <input className={inputClass} value={account[key]}
                      onChange={(e) => setAccount((prev) => ({ ...prev, [key]: e.target.value }))}/>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === "Security" && (
            <>
              <section className="rounded-2xl border bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold">Security</h2>
                <p className="mt-1 text-sm text-gray-500">Keep your account safe and secure.</p>

                <div className="mt-6">
                  <label className={labelClass}>Current Password</label>
                  <input type="password" placeholder="Enter current password" className={inputClass}/>
                  <label className={`${labelClass} mt-4`}>New Password</label>
                  <input type="password" placeholder="Enter new password" className={inputClass}/>
                  <label className={`${labelClass} mt-4`}>Confirm New Password</label>
                  <input type="password" placeholder="Confirm new password" className={inputClass}/>
                </div>
              </section>

              <section className="rounded-2xl border bg-white p-6 shadow-sm">
                <Toggle label="Two-Factor Authentication"
                  description="Add an extra layer of security to your account."
                  checked={preferences.twoFactor}
                  onChange={() => toggle("twoFactor")}/>
              </section>
            </>
          )}

          {activeSection === "Notifications" && (
            <section className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">Notification Preferences</h2>
              <p className="mt-1 text-sm text-gray-500">Choose which notifications you want to receive.</p>

              <div className="mt-5 divide-y">
                <Toggle label="Job Alerts" description="Get notified about new job opportunities."
                  checked={preferences.jobAlerts} onChange={() => toggle("jobAlerts")}/>
                <Toggle label="Application Updates" description="Receive updates on your applications."
                  checked={preferences.applicationUpdates} onChange={() => toggle("applicationUpdates")}/>
                <Toggle label="Interview Reminders" description="Get reminders for scheduled interviews."
                  checked={preferences.interviewReminders} onChange={() => toggle("interviewReminders")}/>
                <Toggle label="System Updates" description="Important platform and account updates."
                  checked={preferences.systemUpdates} onChange={() => toggle("systemUpdates")}/>
              </div>
            </section>
          )}

          {activeSection === "Privacy" && (
            <section className="rounded-2xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">Privacy Settings</h2>
              <p className="mt-1 text-sm text-gray-500">Control your profile visibility and data usage.</p>

              <div className="mt-5 divide-y">
                <Toggle label="Profile Visibility"
                  description="Allow recruiters to view your profile."
                  checked={preferences.profileVisibility}
                  onChange={() => toggle("profileVisibility")}/>
                <Toggle label="Data Usage"
                  description="Allow your data to be used for job recommendations."
                  checked={preferences.dataUsage}
                  onChange={() => toggle("dataUsage")}/>
              </div>
            </section>
          )}

          <div className="flex justify-end gap-3 border-t pt-5">
            <button onClick={() => window.location.reload()}
              className="flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold text-gray-600">
              <X size={16}/> Cancel
            </button>

            <button onClick={saveSettings}
              className="flex items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
              <Save size={16}/> Save Changes
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-5">
      <div>
        <p className="font-semibold text-gray-800">{label}</p>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button type="button" role="switch" aria-checked={checked} onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-emerald-600" : "bg-gray-300"}`}>
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${checked ? "left-6" : "left-1"}`}/>
      </button>
    </div>
  );
}