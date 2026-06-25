import { Link, useLocation } from "../router";
import {
  LayoutDashboard,
  CheckCircle,
  Map,
  Wrench,
  Megaphone,
  BookOpen,
  StickyNote,
  Users,
  Presentation,
  Activity,
  Cpu,
  User,
  ChevronLeft,
  ChevronRight,
  Rocket
} from "lucide-react";
import { clsx } from "clsx";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: CheckCircle, label: "Validator", href: "/validator" },
  { icon: Map, label: "Roadmap", href: "/roadmap" },
  { icon: Wrench, label: "Tools", href: "/tools" },
  { icon: Megaphone, label: "Marketing", href: "/marketing-planner" },
  { icon: BookOpen, label: "Stories", href: "/stories" },
  { icon: StickyNote, label: "Notes", href: "/notes" },
  { icon: Users, label: "Investors", href: "/investors" },
  { icon: Presentation, label: "Pitch Deck", href: "/pitch-deck" },
  { icon: Activity, label: "Health Score", href: "/health-score" },
  { icon: Cpu, label: "Simulator", href: "/simulator" },
  { icon: User, label: "Profile", href: "/profile" }
];

export function Sidebar() {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-border transition-all duration-300 z-30",
        collapsed ? "w-16" : "w-60"
      )}
    >
      <div className="flex flex-col h-full">
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-text-muted hover:bg-gray-100 hover:text-text-main"
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className={clsx("w-5 h-5 flex-shrink-0", isActive && "text-primary")} />
                {!collapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-text-muted hover:bg-gray-100 rounded-xl transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ user, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">Welcome back, {user?.name || "Founder"} 👋</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">
                  {user?.name?.[0] || "U"}
                </span>
              </div>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-border py-2">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                  onClick={() => setDropdownOpen(false)}
                >
                  Profile
                </Link>
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                  onClick={() => setDropdownOpen(false)}
                >
                  Settings
                </Link>
                <hr className="my-2" />
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-gray-50"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
