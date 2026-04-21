import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, FileText, Image, BookOpen, BarChart3, Settings, FolderKanban,
} from "lucide-react";
import { useUser, getInitials } from "@/context/UserContext";
import logoPath from "/aida-logo.png";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: FolderKanban,   label: "Projects",   href: "/projects" },
  { icon: FileText,       label: "Campaigns",  href: "/campaigns" },
  { icon: Image,          label: "Assets",     href: "/assets" },
  { icon: BookOpen,       label: "Library",    href: "/library" },
  { icon: BarChart3,      label: "Analytics",  href: "/analytics" },
  { icon: Settings,       label: "Settings",   href: "/settings" },
];

export default function DashboardLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const [location] = useLocation();
  const { user } = useUser();
  const initials = getInitials(user?.name);

  return (
    <div className="flex min-h-screen bg-[#F5F6FA]">
      {/* ── Sidebar ── */}
      <aside className="w-16 bg-white border-r border-[#E2E4EA] flex flex-col items-center py-4 gap-1 fixed left-0 top-0 h-full z-40">
        <div className="mb-6 mt-1">
          <img src={logoPath} alt="AIDA" className="w-8 h-8 object-contain" />
        </div>

        {sidebarItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              data-tip={item.label}
              data-testid={`sidebar-${item.label.toLowerCase()}`}
              className={`sidebar-tooltip relative w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-[#EEE9FF] text-[#6B4EFF]"
                  : "text-[#C4C9D4] hover:bg-[#F5F6FA] hover:text-[#6B4EFF]"
              }`}
              style={
                isActive
                  ? { boxShadow: "0 0 0 1px rgba(107,78,255,0.2), 0 4px 14px rgba(107,78,255,0.18)" }
                  : {}
              }
            >
              <item.icon
                className={`w-5 h-5 transition-transform duration-200 ${isActive ? "scale-110" : ""}`}
              />
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#6B4EFF] rounded-r-full -ml-0.5"
                />
              )}
            </Link>
          );
        })}
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 ml-16 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur-sm border-b border-[#E2E4EA] h-14 flex items-center justify-between px-6 sticky top-0 z-30">
          <span className="text-sm font-semibold text-[#111827]">{title}</span>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 bg-[#EEE9FF] rounded-full flex items-center justify-center"
              style={{ boxShadow: "0 0 0 2px rgba(107,78,255,0.15)" }}
            >
              <span className="text-xs font-bold text-[#6B4EFF]">{initials}</span>
            </div>
            {user?.name && (
              <span className="text-sm font-medium text-[#374151] hidden sm:block">{user.name}</span>
            )}
          </div>
        </header>

        {/* Page content — fade-slide in on each navigation */}
        <main key={location} className="flex-1 page-enter">
          {children}
        </main>
      </div>
    </div>
  );
}
