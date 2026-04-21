import { useState } from "react";
import { Building2, FolderKanban, Image, Mail, FileText, BarChart3, Zap, Activity, Radio } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useBrand } from "@/context/BrandContext";

type Tab = "log" | "campaigns";

const TYPE_ICON: Record<string, React.FC<{ className?: string }>> = {
  BRAND:    Building2,
  PROJECT:  FolderKanban,
  IMAGE:    Image,
  BANNER:   Image,
  EMAIL:    Mail,
  BROCHURE: FileText,
  VIDEO:    BarChart3,
  REPORT:   FileText,
};

const TYPE_COLOR: Record<string, string> = {
  BRAND:    "text-violet-600 bg-violet-50",
  PROJECT:  "text-sky-600 bg-sky-50",
  IMAGE:    "text-pink-600 bg-pink-50",
  BANNER:   "text-amber-600 bg-amber-50",
  EMAIL:    "text-emerald-600 bg-emerald-50",
  BROCHURE: "text-orange-600 bg-orange-50",
  VIDEO:    "text-purple-600 bg-purple-50",
  REPORT:   "text-gray-600 bg-gray-50",
};

const STATUS_CONFIG = {
  generating: { label: "Generating",  dot: "bg-amber-400",  bar: "bg-amber-400",  text: "text-amber-600",  bg: "bg-amber-50",  border: "border-amber-200" },
  processing: { label: "Processing",  dot: "bg-sky-400",    bar: "bg-sky-400",    text: "text-sky-600",    bg: "bg-sky-50",    border: "border-sky-200" },
  completed:  { label: "Completed",   dot: "bg-emerald-400", bar: "bg-emerald-400", text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
};

export default function ActivityPage() {
  const { activity, activeCampaigns } = useBrand();
  const [tab, setTab] = useState<Tab>("log");

  return (
    <DashboardLayout title="Activity">
      <div className="px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Activity</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Track all actions and live campaign generation across your brands.</p>
          </div>
          <div className="flex items-center gap-2">
            {activeCampaigns.length > 0 && (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-3 py-1.5">
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                {activeCampaigns.length} running
              </div>
            )}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] bg-white border border-[#E2E4EA] rounded-xl px-3 py-2 shadow-sm">
              <Zap className="w-3.5 h-3.5 text-[#6B4EFF]" />
              {activity.length} events
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-[#E2E4EA] rounded-xl p-0.5 mb-5 max-w-xs shadow-sm">
          {([
            { id: "log" as Tab,       label: "Activity Log",      icon: Activity },
            { id: "campaigns" as Tab, label: "Active Campaigns",  icon: Radio,   badge: activeCampaigns.length },
          ] as { id: Tab; label: string; icon: React.FC<{ className?: string }>; badge?: number }[]).map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-lg transition-all"
              style={tab === id
                ? { background: "linear-gradient(135deg,#6B4EFF,#9B7DFF)", color: "#fff", boxShadow: "0 2px 8px rgba(107,78,255,0.25)" }
                : { color: "#9CA3AF" }}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
              {badge != null && badge > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0 rounded-full" style={tab === id ? { background: "rgba(255,255,255,0.25)", color: "#fff" } : { background: "#FEF3C7", color: "#D97706" }}>
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === "log" ? <ActivityLogTab /> : <ActiveCampaignsTab />}
      </div>
    </DashboardLayout>
  );
}

function ActivityLogTab() {
  const { activity } = useBrand();
  return (
    <div className="space-y-2 max-w-2xl">
      {activity.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#EEE9FF] flex items-center justify-center mb-4">
            <Activity className="w-6 h-6 text-[#6B4EFF]" />
          </div>
          <h3 className="text-sm font-bold text-[#111827] mb-1">No activity yet</h3>
          <p className="text-xs text-[#6B7280]">Create a brand and generate content to see your history here.</p>
        </div>
      ) : activity.map((log) => {
        const Icon = TYPE_ICON[log.type] ?? Zap;
        const colorClass = TYPE_COLOR[log.type] ?? "text-gray-600 bg-gray-50";
        return (
          <div key={log.id} className="flex items-start gap-4 bg-white border border-[#E2E4EA] rounded-2xl px-5 py-3.5 shadow-sm hover:border-[#6B4EFF]/20 transition-all">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#111827] leading-tight">{log.text}</p>
              <div className="flex items-center gap-2 mt-0.5 text-xs text-[#9CA3AF]">
                {log.brandName && <span className="text-[#6B4EFF] font-medium">{log.brandName}</span>}
                {log.brandName && log.projectName && <span>·</span>}
                {log.projectName && <span>{log.projectName}</span>}
              </div>
            </div>
            <span className="text-xs text-[#C4C9D4] flex-shrink-0 mt-0.5">{log.time}</span>
          </div>
        );
      })}
    </div>
  );
}

function ActiveCampaignsTab() {
  const { activeCampaigns } = useBrand();

  if (activeCampaigns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center max-w-2xl">
        <div className="w-14 h-14 rounded-2xl bg-[#EEE9FF] flex items-center justify-center mb-4">
          <Radio className="w-6 h-6 text-[#6B4EFF]" />
        </div>
        <h3 className="text-sm font-bold text-[#111827] mb-1">No active campaigns</h3>
        <p className="text-xs text-[#6B7280]">When AI is generating content, live tasks will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-w-2xl">
      {activeCampaigns.map((campaign) => {
        const cfg = STATUS_CONFIG[campaign.status];
        return (
          <div
            key={campaign.id}
            className={`bg-white border rounded-2xl px-5 py-4 shadow-sm ${cfg.border}`}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot} ${campaign.status !== "completed" ? "animate-pulse" : ""}`} />
                  <p className="text-sm font-bold text-[#111827] truncate">{campaign.name}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                  <span className="text-[#6B4EFF] font-medium">{campaign.brandName}</span>
                  <span>·</span>
                  <span>{campaign.projectName}</span>
                </div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border flex-shrink-0 ${cfg.text} ${cfg.bg} ${cfg.border}`}>
                {cfg.label}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 bg-[#F5F6FA] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
                style={{ width: `${campaign.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-[10px] text-[#9CA3AF]">Started {campaign.startedAt}</span>
              <span className="text-[10px] font-semibold text-[#6B7280]">{campaign.progress}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
