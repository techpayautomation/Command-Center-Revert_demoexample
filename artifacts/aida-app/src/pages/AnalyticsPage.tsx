import { useMemo } from "react";
import { TrendingUp, ImageIcon, Zap, Download, BarChart3, Radio } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand } from "@/context/BrandContext";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const ASSET_TYPE_CONFIG: Record<string, { label: string; color: string }> = {
  IMAGE:    { label: "Images",    color: "bg-violet-400" },
  VIDEO:    { label: "Videos",    color: "bg-purple-400" },
  BROCHURE: { label: "Brochures", color: "bg-sky-400" },
  EMAIL:    { label: "Emails",    color: "bg-emerald-400" },
  BANNER:   { label: "Ad Banners", color: "bg-amber-400" },
  REPORT:   { label: "Reports",   color: "bg-pink-400" },
};

function MiniLineChart({ data, max }: { data: number[]; max: number }) {
  const w = 100;
  const h = 60;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - (v / max) * (h - 8) - 4;
    return `${x},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(107,78,255,0.15)" />
          <stop offset="100%" stopColor="rgba(107,78,255,0)" />
        </linearGradient>
      </defs>
      <polygon points={`0,${h} ${pts.join(" ")} ${w},${h}`} fill="url(#lg)" />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke="#6B4EFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - (v / max) * (h - 8) - 4;
        return <circle key={i} cx={x} cy={y} r="1.5" fill="#6B4EFF" />;
      })}
    </svg>
  );
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch { return "—"; }
}

function capTypeFromName(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("video")) return "VIDEO";
  if (lower.includes("social")) return "SOCIAL";
  if (lower.includes("content")) return "CONTENT";
  if (lower.includes("campaign playbook")) return "PLAYBOOK";
  if (lower.includes("event playbook")) return "EVENT";
  if (lower.includes("abm")) return "ABM";
  if (lower.includes("website")) return "WEBSITE";
  if (lower.includes("aeo") || lower.includes("geo")) return "AEO";
  if (lower.includes("mdf")) return "MDF";
  return "CAMPAIGN";
}

export default function AnalyticsPage() {
  const { projects, assets, activeCampaigns, getProjectAssets } = useBrand();

  const currentYear = new Date().getFullYear();

  // Monthly campaign creation trend (current year)
  const monthlyData = useMemo(() => {
    const counts = new Array(12).fill(0);
    projects.forEach((p) => {
      try {
        const d = new Date(p.createdAt);
        if (d.getFullYear() === currentYear) counts[d.getMonth()]++;
      } catch {}
    });
    return counts;
  }, [projects, currentYear]);

  const lineMax = Math.max(...monthlyData, 1);

  // Bar chart: assets by type (only types that have >0)
  const barChartData = useMemo(() => {
    const counts: Record<string, number> = {};
    assets.forEach((a) => { counts[a.type] = (counts[a.type] ?? 0) + 1; });
    const rows = Object.entries(ASSET_TYPE_CONFIG)
      .map(([type, cfg]) => ({ label: cfg.label, color: cfg.color, value: counts[type] ?? 0 }))
      .filter((b) => b.value > 0);
    return rows.length > 0 ? rows : null;
  }, [assets]);

  const maxBar = barChartData ? Math.max(...barChartData.map((b) => b.value), 1) : 1;

  // KPI counts
  const campaignsCreated = projects.length;
  const assetsGenerated  = assets.length;
  const activeCount      = activeCampaigns.filter((c) => c.status !== "completed").length;
  const downloads        = useMemo(() => {
    try { return parseInt(localStorage.getItem("aida-downloads") ?? "0", 10) || 0; } catch { return 0; }
  }, []);

  const kpiCards = [
    { label: "Campaigns Created", value: campaignsCreated, icon: Zap,       color: "bg-violet-50 text-violet-500" },
    { label: "Assets Generated",  value: assetsGenerated,  icon: ImageIcon,  color: "bg-sky-50 text-sky-500" },
    { label: "Active Campaigns",  value: activeCount,      icon: TrendingUp, color: "bg-emerald-50 text-emerald-500" },
    { label: "Downloads",         value: downloads,        icon: Download,   color: "bg-amber-50 text-amber-500" },
  ];

  return (
    <DashboardLayout title="Analytics">
      <div className="px-6 lg:px-8 py-6 space-y-7">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">Overview</h2>
          <p className="text-sm text-[#6B7280] mt-0.5">Live performance across all brands and campaigns.</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((k) => (
            <div key={k.label} className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${k.color}`}>
                <k.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-[#111827] mb-0.5">{k.value}</div>
              <div className="text-xs font-medium text-[#374151]">{k.label}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Line chart — Campaigns per month */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Campaigns Created</h3>
                <p className="text-xs text-[#6B7280]">Monthly trend — {currentYear}</p>
              </div>
              <TrendingUp className="w-4 h-4 text-[#6B4EFF]" />
            </div>
            {campaignsCreated === 0 ? (
              <div className="h-40 flex items-center justify-center">
                <p className="text-xs text-[#C4C9D4]">No campaigns yet — data will appear here.</p>
              </div>
            ) : (
              <div className="h-40 mb-3">
                <MiniLineChart data={monthlyData} max={lineMax} />
              </div>
            )}
            <div className="flex justify-between mt-2">
              {MONTHS.map((m) => (
                <span key={m} className="text-xs text-[#C4C9D4]">{m[0]}</span>
              ))}
            </div>
          </div>

          {/* Bar chart — Assets by type */}
          <div className="bg-white border border-[#E2E4EA] rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Campaign Performance</h3>
                <p className="text-xs text-[#6B7280]">Assets by content type</p>
              </div>
              <BarChart3 className="w-4 h-4 text-[#6B4EFF]" />
            </div>
            {!barChartData ? (
              <div className="h-28 flex items-center justify-center">
                <p className="text-xs text-[#C4C9D4]">No assets generated yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {barChartData.map((b) => (
                  <div key={b.label} className="flex items-center gap-3">
                    <span className="text-xs text-[#6B7280] w-24 flex-shrink-0">{b.label}</span>
                    <div className="flex-1 bg-[#F5F6FA] rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${b.color} transition-all duration-700`}
                        style={{ width: `${(b.value / maxBar) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#374151] w-5 text-right">{b.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Campaign Activity Table */}
        <div className="bg-white border border-[#E2E4EA] rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4EA]">
            <h3 className="text-sm font-bold text-[#111827]">Campaign Activity Log</h3>
          </div>

          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] flex items-center justify-center mb-3">
                <Radio className="w-5 h-5 text-[#6B4EFF]" />
              </div>
              <p className="text-sm font-bold text-[#111827] mb-1">No campaigns yet</p>
              <p className="text-xs text-[#9CA3AF]">Click a capability block to create your first campaign.</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-[#F5F6FA]">
                  {["Campaign", "Type", "Assets", "Status", "Date"].map((h) => (
                    <th key={h} className="text-left px-5 py-2.5 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...projects].reverse().map((project) => {
                  const projectAssets = getProjectAssets(project.id);
                  const capType = capTypeFromName(project.name);
                  const isActive = activeCampaigns.some(
                    (c) => c.projectId === project.id && c.status !== "completed"
                  );
                  return (
                    <tr key={project.id} className="border-t border-[#F5F6FA] hover:bg-[#FAFBFF] transition-colors">
                      <td className="px-5 py-3 text-sm text-[#374151] font-medium max-w-[200px] truncate">{project.name}</td>
                      <td className="px-5 py-3">
                        <span className="text-xs font-bold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded">{capType}</span>
                      </td>
                      <td className="px-5 py-3 text-sm text-[#6B7280]">{projectAssets.length}</td>
                      <td className="px-5 py-3">
                        {isActive ? (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded border text-[#6B4EFF] bg-[#EEE9FF] border-[#6B4EFF]/20">
                            Active
                          </span>
                        ) : (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded border text-emerald-600 bg-emerald-50 border-emerald-200">
                            Ready
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-xs text-[#9CA3AF]">{formatDate(project.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
