import { useState } from "react";
import {
  Bell, BriefcaseBusiness, CalendarDays, Mail,
  Star, Check, MoreVertical, Trash2
} from "lucide-react";

type NotificationType = "Application" | "Interview" | "Message" | "Job";

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  type: NotificationType;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Application Status Updated",
    description: "Your Software Engineer application at TechNova has been shortlisted.",
    time: "10 minutes ago",
    type: "Application",
    read: false,
  },
  {
    id: 2,
    title: "Interview Invitation",
    description: "You have been invited for an interview at TechNova.",
    time: "35 minutes ago",
    type: "Interview",
    read: false,
  },
  {
    id: 3,
    title: "New Message from Recruiter",
    description: "You have received a new message regarding your application.",
    time: "1 hour ago",
    type: "Message",
    read: false,
  },
  {
    id: 4,
    title: "Recommended Job for You",
    description: "We found a Software Engineer position matching your profile.",
    time: "3 hours ago",
    type: "Job",
    read: true,
  },
  {
    id: 5,
    title: "Application Status Updated",
    description: "Your Frontend Developer application is under review.",
    time: "Yesterday",
    type: "Application",
    read: true,
  },
];

const notificationIcons = {
  Application: BriefcaseBusiness,
  Interview: CalendarDays,
  Message: Mail,
  Job: Star,
};

export default function CandidateNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");

  const filtered = notifications.filter((notification) =>
    filter === "All" ||
    (filter === "Unread" && !notification.read) ||
    notification.type === filter
  );

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const toggleRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) => item.id === id ? { ...item, read: !item.read } : item)
    );
  };

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-7">
      <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
      <p className="mt-2 text-gray-500">
        Stay updated on your applications, jobs and interviews.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {["All", "Unread", "Application", "Interview", "Message", "Job"].map((item) => (
          <button key={item} onClick={() => setFilter(item)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              filter === item
                ? "bg-emerald-800 text-white"
                : "border bg-white text-gray-600 hover:bg-emerald-50"
            }`}>
            {item === "All" ? `All (${notifications.length})` : item}
          </button>
        ))}

        <button onClick={markAllRead}
          className="ml-auto flex items-center gap-2 rounded-lg border border-emerald-600 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
          <Check size={17}/> Mark all as read
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {filtered.map((item) => {
            const Icon = notificationIcons[item.type];

            return (
              <div key={item.id}
                className={`flex gap-4 rounded-2xl border p-5 shadow-sm ${
                  item.read ? "bg-white" : "border-emerald-100 bg-emerald-50/70"
                }`}>
                <div className="h-fit rounded-xl bg-emerald-100 p-3 text-emerald-800">
                  <Icon size={24}/>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-gray-600">{item.description}</p>

                  <div className="mt-4 flex gap-4">
                    <button onClick={() => toggleRead(item.id)}
                      className="text-xs font-semibold text-emerald-700 hover:underline">
                      Mark as {item.read ? "unread" : "read"}
                    </button>

                    <button onClick={() => removeNotification(item.id)}
                      className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:underline">
                      <Trash2 size={13}/> Delete
                    </button>
                  </div>
                </div>

                {!item.read && <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-600"/>}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-xl border bg-white p-12 text-center text-gray-500">
              No notifications found.
            </div>
          )}
        </div>

        <aside className="h-fit space-y-5">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-100 p-6">
            <Bell size={35} className="text-emerald-700"/>
            <h2 className="mt-4 text-xl font-bold text-emerald-950">Stay in the Loop</h2>
            <p className="mt-2 text-sm text-emerald-800">
              Get updates about your applications and career opportunities.
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="font-bold text-gray-900">Notification Summary</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Summary title="Total" value={notifications.length}/>
              <Summary title="Unread" value={unreadCount}/>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Summary({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl bg-emerald-50 p-4 text-center">
      <p className="text-2xl font-bold text-emerald-800">{value}</p>
      <p className="mt-1 text-xs text-gray-500">{title}</p>
    </div>
  );
}