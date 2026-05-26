import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard, BarChart3, Settings, Activity, Building2, Plus,
  ChevronDown, ChevronRight, Clock, Briefcase, Mail, Phone, Image,
  CalendarDays, TrendingUp, UserPlus, Hammer, LineChart, FolderOpen,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import logoPath from "/redington-logo.webp";
import CreateBrandModal from "./CreateBrandModal";

/* ─── Shared collapsible section ─── */
type SubItem = { href: string; icon: React.FC<{ className?: string }>; label: string };

function NavSection({
  label, icon: SectionIcon, isActive, subItems, location, extra,
}: {
  label: string;
  icon: React.FC<{ className?: string }>;
  isActive: boolean;
  subItems: SubItem[];
  location: string;
  extra?: React.ReactNode;
}) {
  const [open, setOpen] = useState(isActive);

  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all"
        style={isActive ? { background: "#EEE9FF", color: "#6B4EFF" } : { color: "#9CA3AF" }}
        onMouseEnter={e => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; (e.currentTarget as HTMLElement).style.color = "#374151"; } }}
        onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#9CA3AF"; } }}
      >
        <SectionIcon className="w-4 h-4 flex-shrink-0" />
        <span className="flex-1 text-left truncate">{label}</span>
        {open ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
      </button>

      {open && (
        <div className="ml-2 mt-0.5 space-y-0.5">
          {subItems.map(({ href, icon: Icon, label: itemLabel }) => {
            const itemActive = location === href;
            return (
              <a
                key={href}
                href={href}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all"
                style={itemActive
                  ? { background: "#EEE9FF", color: "#6B4EFF", fontWeight: 600 }
                  : { color: "#6B7280", fontWeight: 500 }}
                onMouseEnter={e => { if (!itemActive) (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; }}
                onMouseLeave={e => { if (!itemActive) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">{itemLabel}</span>
                {itemActive && <span className="w-1.5 h-1.5 rounded-full bg-[#6B4EFF] ml-auto flex-shrink-0" />}
              </a>
            );
          })}
          {extra}
        </div>
      )}
    </div>
  );
}

export default function DashboardLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const [location, navigate] = useLocation();
  const { brands, activeBrandId, setActiveBrandId, activeBrand } = useBrand();
  const [showCreateBrand, setShowCreateBrand] = useState(false);

  const handleBrandClick = (brandId: string) => {
    setActiveBrandId(brandId);
    if (location !== "/dashboard") navigate("/dashboard");
  };

  const navItem = (href: string, icon: React.FC<{ className?: string }>, label: string) => {
    const Icon = icon;
    const isActive = location === href;
    return (
      <Link
        href={href}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group"
        style={isActive
          ? { background: "#EEE9FF", color: "#6B4EFF", boxShadow: "0 0 0 1px rgba(107,78,255,0.15)" }
          : { color: "#9CA3AF" }}
        onMouseEnter={(e) => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; (e.currentTarget as HTMLElement).style.color = "#374151"; } }}
        onMouseLeave={(e) => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#9CA3AF"; } }}
      >
        <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-[#6B4EFF]" : ""}`} />
        <span className="text-xs font-semibold truncate">{label}</span>
        {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#6B4EFF] rounded-r-full" />}
      </Link>
    );
  };

  /* ── Section active checks ── */
  const isPlanActive = location === "/plan" || location.startsWith("/plan/") || location === "/brands" || location === "/projects";
  const isBuildActive = location === "/nurture" || location === "/assets" || location === "/calls" || location === "/accounts";
  const isMeasureActive = location === "/dashboard" || location === "/deals";

  /* ── Plan → Brands extra slot ── */
  const brandsExtra = (
    <div className="mt-0.5">
      {brands.length === 0 ? (
        <p className="text-[10px] text-[#C4C9D4] px-3 py-1.5">No brands yet</p>
      ) : (
        brands.map(brand => {
          const isActiveBrand = brand.id === activeBrandId;
          return (
            <button
              key={brand.id}
              onClick={() => handleBrandClick(brand.id)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all"
              style={isActiveBrand
                ? { background: "#EEE9FF", color: "#6B4EFF", fontWeight: 600 }
                : { color: "#6B7280", fontWeight: 500 }}
              onMouseEnter={e => { if (!isActiveBrand) (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; }}
              onMouseLeave={e => { if (!isActiveBrand) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="w-3.5 h-3.5 rounded object-contain flex-shrink-0" />
              ) : (
                <div className="w-3.5 h-3.5 rounded flex-shrink-0 flex items-center justify-center" style={{ background: brand.brandColor + "33" }}>
                  <Building2 className="w-2.5 h-2.5" style={{ color: brand.brandColor }} />
                </div>
              )}
              <span className="truncate flex-1 text-left">{brand.name}</span>
              {isActiveBrand && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />}
            </button>
          );
        })
      )}
      <button
        onClick={() => setShowCreateBrand(true)}
        className="w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-semibold text-[#6B4EFF] hover:bg-[#EEE9FF] transition-colors"
      >
        <Plus className="w-3 h-3" />
        Create Brand
      </button>
    </div>
  );

  return (
    <>
      {showCreateBrand && <CreateBrandModal onClose={() => setShowCreateBrand(false)} />}

      <div className="flex h-screen overflow-hidden bg-[#F5F6FA]">
        {/* ── Sidebar ── */}
        <aside className="w-52 flex-shrink-0 bg-white border-r border-[#E2E4EA] flex flex-col pb-4 overflow-hidden">
          <div
            className="flex items-center justify-center"
            style={{ padding: "20px 12px", marginBottom: "12px", background: "transparent" }}
          >
            <img src={logoPath} alt="AIDA" className="object-contain" style={{ width: "100%", maxWidth: "180px", height: "auto" }} />
          </div>

          <nav className="flex-1 px-2 space-y-0.5 overflow-y-auto">

            {/* 1. Plan */}
            <NavSection
              label="Plan"
              icon={CalendarDays}
              isActive={isPlanActive}
              location={location}
              subItems={[
                { href: "/plan",               icon: CalendarDays, label: "Calendar"            },
                { href: "/plan/opportunities", icon: TrendingUp,   label: "Cross-sell / Up-sell" },
                { href: "/plan/acquisition",   icon: UserPlus,     label: "New Acquisition"      },
                { href: "/projects",           icon: FolderOpen,   label: "Projects"             },
              ]}
              extra={brandsExtra}
            />

            {/* 2. Build & Manage */}
            <NavSection
              label="Build & Manage"
              icon={Hammer}
              isActive={isBuildActive}
              location={location}
              subItems={[
                { href: "/nurture",   icon: Mail,     label: "Nurture"               },
                { href: "/assets",    icon: Image,    label: "Assets"                },
                { href: "/calls",     icon: Phone,    label: "AI Calls"              },
                { href: "/accounts",  icon: Building2, label: "Enterprise Accounts"  },
              ]}
            />

            {/* 3. Measure */}
            <NavSection
              label="Measure"
              icon={LineChart}
              isActive={isMeasureActive}
              location={location}
              subItems={[
                { href: "/dashboard", icon: LayoutDashboard, label: "Command Center" },
                { href: "/deals",     icon: Briefcase,       label: "Deal Reg"       },
              ]}
            />

            <div className="my-2 border-t border-[#F0F1F5]" />

            <div className="relative">{navItem("/history",  Clock,    "History")}</div>
            <div className="relative">{navItem("/analytics",BarChart3,"Analytics")}</div>
            <div className="relative">{navItem("/activity", Activity, "Activity")}</div>
            <div className="relative">{navItem("/settings", Settings, "Settings")}</div>
          </nav>
        </aside>

        {/* ── Main area ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="bg-white/90 backdrop-blur-sm border-b border-[#E2E4EA] h-14 flex items-center justify-between px-6 flex-shrink-0 z-30">
            <span className="text-sm font-semibold text-[#111827]">{title}</span>

            <div className="flex items-center gap-2.5">
              {activeBrand ? (
                <>
                  {activeBrand.logo ? (
                    <img src={activeBrand.logo} alt={activeBrand.name} className="w-6 h-6 rounded-md object-contain border border-[#E2E4EA]" />
                  ) : (
                    <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: activeBrand.brandColor + "22" }}>
                      <Building2 className="w-3.5 h-3.5" style={{ color: activeBrand.brandColor }} />
                    </div>
                  )}
                  <span className="text-sm font-semibold text-[#111827] hidden sm:block max-w-[160px] truncate">
                    {activeBrand.name}
                  </span>
                </>
              ) : (
                <img src="/cisco-logo.png" alt="Cisco" className="h-6 object-contain" />
              )}
            </div>
          </header>

          <main key={location} className="flex-1 min-h-0 overflow-auto page-enter">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
