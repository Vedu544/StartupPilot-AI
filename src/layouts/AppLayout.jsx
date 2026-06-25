import { useState } from "react";
import { Sidebar, Topbar } from "../components/Sidebar";
import { Bell, Search } from "lucide-react";
import { notifications } from "../mock/data";

export function AppLayout({ children, user, onLogout }) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-bg-base">
      <Topbar user={user} onLogout={onLogout} />
      <Sidebar />
      <main className="ml-60 pt-0 min-h-[calc(100vh-4rem)]">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
