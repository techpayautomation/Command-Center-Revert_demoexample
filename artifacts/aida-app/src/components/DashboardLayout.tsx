import { useState } from "react";
import { Link, useLocation } from "wouter";
import { LayoutDashboard, BarChart3, Settings, Activity, Building2, Plus, ChevronDown, ChevronRight } from "lucide-react";
import { useUser, getInitials } from "@/context/UserContext";
import { useBrand } from "@/context/BrandContext";
import logoPath from "/aida-logo.png";
import CreateBrandModal from "./CreateBrandModal";

export default function DashboardLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const [location] = useLocation();
  const { user } = useUser();
  const { brands, activeBrandId, setActiveBrandId, activeBrand } = useBrand();
  const initials = getInitials(user?.name);
  const [brandsOpen, setBrandsOpen] = useState(true);
  const [showCreateBrand, setShowCreateBrand] = useState(false);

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

  return (
    <>
      {showCreateBrand && <CreateBrandModal onClose={() => setShowCreateBrand(false)} />}

      <div className="flex h-screen overflow-hidden bg-[#F5F6FA]">
        {/* ── Sidebar ── */}
        <aside className="w-52 flex-shrink-0 bg-white border-r border-[#E2E4EA] flex flex-col py-4 overflow-hidden">
          {/* Logo */}
          <div className="flex items-center gap-2.5 px-4 mb-6">
            <img src={logoPath} alt="AIDA" className="w-7 h-7 object-contain" />
            <span className="text-sm font-black text-[#111827] tracking-tight">AIDA</span>
          </div>

          <nav className="flex-1 px-2 space-y-0.5 overflow-y-auto">
            <div className="relative">{navItem("/dashboard", LayoutDashboard, "Command Center")}</div>

            {/* Brands section */}
            <div>
              <button
                onClick={() => setBrandsOpen((v) => !v)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#9CA3AF] hover:bg-[#F5F6FA] hover:text-[#374151] transition-all"
              >
                <Building2 className="w-4 h-4 flex-shrink-0" />
                <Link href="/brands" className="flex-1 text-left hover:text-[#6B4EFF]" onClick={(e) => e.stopPropagation()}>
                  Brands
                </Link>
                {brandsOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
              </button>

              {brandsOpen && (
                <div className="ml-2 mt-0.5 space-y-0.5">
                  {brands.length === 0 ? (
                    <p className="text-[10px] text-[#C4C9D4] px-3 py-1.5">No brands yet</p>
                  ) : (
                    brands.map((brand) => {
                      const isActiveBrand = brand.id === activeBrandId;
                      return (
                        <button
                          key={brand.id}
                          onClick={() => setActiveBrandId(brand.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all"
                          style={isActiveBrand
                            ? { background: "#EEE9FF", color: "#6B4EFF", fontWeight: 600 }
                            : { color: "#6B7280", fontWeight: 500 }}
                          onMouseEnter={(e) => { if (!isActiveBrand) (e.currentTarget as HTMLElement).style.background = "#F5F6FA"; }}
                          onMouseLeave={(e) => { if (!isActiveBrand) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                        >
                          {brand.logo ? (
                            <img src={brand.logo} alt={brand.name} className="w-4 h-4 rounded object-contain flex-shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded flex-shrink-0 flex items-center justify-center" style={{ background: brand.brandColor + "33" }}>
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
              )}
            </div>

            <div className="my-2 border-t border-[#F5F6FA]" />

            <div className="relative">{navItem("/analytics", BarChart3, "Analytics")}</div>
            <div className="relative">{navItem("/activity", Activity, "Activity")}</div>
            <div className="relative">{navItem("/settings", Settings, "Settings")}</div>
          </nav>

          {/* User footer */}
          <div className="mx-2 mt-2 px-3 py-2.5 border-t border-[#F5F6FA] flex items-center gap-2.5">
            <div className="w-7 h-7 bg-[#EEE9FF] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-[10px] font-bold text-[#6B4EFF]">{initials}</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#111827] truncate">{user?.name ?? "User"}</p>
              {user?.org && <p className="text-[10px] text-[#9CA3AF] truncate">{user.org}</p>}
            </div>
          </div>
        </aside>

        {/* ── Main area ── */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <header className="bg-white/90 backdrop-blur-sm border-b border-[#E2E4EA] h-14 flex items-center justify-between px-6 flex-shrink-0 z-30">
            <span className="text-sm font-semibold text-[#111827]">{title}</span>

            {/* Right: Active brand display */}
            <div className="flex items-center gap-2.5">
              {activeBrand ? (
                <>
                  {activeBrand.logo ? (
                    <img
                      src={activeBrand.logo}
                      alt={activeBrand.name}
                      className="w-6 h-6 rounded-md object-contain border border-[#E2E4EA]"
                    />
                  ) : (
                    <div
                      className="w-6 h-6 rounded-md flex items-center justify-center"
                      style={{ background: activeBrand.brandColor + "22" }}
                    >
                      <Building2 className="w-3.5 h-3.5" style={{ color: activeBrand.brandColor }} />
                    </div>
                  )}
                  <span className="text-sm font-semibold text-[#111827] hidden sm:block max-w-[160px] truncate">
                    {activeBrand.name}
                  </span>
                </>
              ) : (
                <span className="text-sm text-[#9CA3AF]">No Brand Selected</span>
              )}
            </div>
          </header>

          {/* Page content */}
          <main key={location} className="flex-1 min-h-0 overflow-auto page-enter">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
