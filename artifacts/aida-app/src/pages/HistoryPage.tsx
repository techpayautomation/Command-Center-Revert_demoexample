import { useMemo } from "react";
import { useLocation } from "wouter";
import { Clock, Building2, ArrowRight, FolderOpen } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand } from "@/context/BrandContext";

interface StoredCapability {
  capabilityId: string;
  capabilityTitle: string;
  iframeURL: string;
  projectName: string;
  timestamp: number;
}

function loadCapabilityMap(brandId: string): Record<string, StoredCapability> {
  try {
    const raw = localStorage.getItem(`aida-capability-map-${brandId}`);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function timeAgo(ts: number): string {
  const diffMs = Date.now() - ts;
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} minute${diffMin !== 1 ? "s" : ""} ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} hour${diffHr !== 1 ? "s" : ""} ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay} day${diffDay !== 1 ? "s" : ""} ago`;
}

function capTypeLabel(capabilityTitle: string): string {
  return capabilityTitle || "Campaign";
}

export default function HistoryPage() {
  const [, navigate] = useLocation();
  const { brands, projects, setActiveBrandId } = useBrand();

  const historyItems = useMemo(() => {
    const items: {
      projectId: string;
      projectName: string;
      brandId: string;
      brandName: string;
      brandLogo?: string;
      brandColor: string;
      capabilityTitle: string;
      timestamp: number;
    }[] = [];

    brands.forEach((brand) => {
      const capMap = loadCapabilityMap(brand.id);
      const brandProjects = projects.filter((p) => p.brandId === brand.id);
      brandProjects.forEach((p) => {
        const stored = capMap[p.id];
        items.push({
          projectId: p.id,
          projectName: p.name,
          brandId: brand.id,
          brandName: brand.name,
          brandLogo: brand.logo,
          brandColor: brand.brandColor,
          capabilityTitle: stored?.capabilityTitle ?? p.name,
          timestamp: stored?.timestamp ?? new Date(p.createdAt).getTime(),
        });
      });
    });

    // Sort by most recently opened/created
    return items.sort((a, b) => b.timestamp - a.timestamp);
  }, [brands, projects]);

  const handleOpen = (item: (typeof historyItems)[number]) => {
    setActiveBrandId(item.brandId);
    localStorage.setItem(
      "aida-pending-open",
      JSON.stringify({ brandId: item.brandId, projectId: item.projectId })
    );
    navigate("/dashboard");
  };

  return (
    <DashboardLayout title="History">
      <div className="px-6 lg:px-8 py-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">History</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">View previously opened campaigns and workspaces.</p>
        </div>

        {historyItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#E8F5EE] flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-[#1A7340]" />
            </div>
            <p className="text-sm font-bold text-[#111827] mb-1">No history yet</p>
            <p className="text-xs text-[#9CA3AF] max-w-xs">
              Open a capability from your brand workspace to start building campaign history.
            </p>
          </div>
        ) : (
          <div className="bg-white border border-[#E2E4EA] rounded-2xl shadow-sm overflow-hidden">
            {historyItems.map((item, idx) => (
              <button
                key={item.projectId}
                onClick={() => handleOpen(item)}
                className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-[#FAFBFF] transition-colors group"
                style={idx > 0 ? { borderTop: "1px solid #F5F6FA" } : {}}
              >
                {/* Brand avatar */}
                <div
                  className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center border border-[#E2E4EA]"
                  style={{ background: item.brandColor + "18" }}
                >
                  {item.brandLogo ? (
                    <img src={item.brandLogo} alt={item.brandName} className="w-7 h-7 object-contain rounded" />
                  ) : (
                    <Building2 className="w-5 h-5" style={{ color: item.brandColor }} />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-bold text-[#111827] truncate">{item.projectName}</span>
                    <span className="text-xs font-bold text-[#1A7340] bg-[#E8F5EE] px-2 py-0.5 rounded flex-shrink-0">
                      {capTypeLabel(item.capabilityTitle)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                    <span className="flex items-center gap-1">
                      <FolderOpen className="w-3 h-3" />
                      {item.brandName}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {timeAgo(item.timestamp)}
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <ArrowRight className="w-4 h-4 text-[#C4C9D4] group-hover:text-[#1A7340] transition-colors flex-shrink-0" />
              </button>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
