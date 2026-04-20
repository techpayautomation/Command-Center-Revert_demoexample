import { useState } from "react";
import { Download, Image, Mail, Bookmark, Video, Filter, FolderOpen, Building2 } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useProject, AssetType } from "@/context/ProjectContext";

type FilterType = "All" | "Images" | "Brochures" | "Emails" | "Videos";

const MOCK_ASSETS = [
  { type: "Images", label: "LinkedIn Product Launch Banner", date: "Apr 19", color: "bg-violet-50 text-violet-400", icon: Image, size: "1200×627", projectLabel: "Demo" },
  { type: "Brochures", label: "AI Solutions Brochure — 2 Page", date: "Apr 18", color: "bg-emerald-50 text-emerald-400", icon: Bookmark, size: "A4", projectLabel: "Demo" },
  { type: "Emails", label: "Webinar Promo — Email 1", date: "Apr 17", color: "bg-amber-50 text-amber-400", icon: Mail, size: "600px", projectLabel: "Demo" },
  { type: "Images", label: "Instagram Story — Webinar", date: "Apr 16", color: "bg-pink-50 text-pink-400", icon: Image, size: "1080×1920", projectLabel: "Demo" },
  { type: "Emails", label: "AI Summit Follow-Up Email", date: "Apr 15", color: "bg-amber-50 text-amber-400", icon: Mail, size: "600px", projectLabel: "Demo" },
  { type: "Brochures", label: "Partner Co-Branded Brochure", date: "Apr 13", color: "bg-emerald-50 text-emerald-400", icon: Bookmark, size: "A4", projectLabel: "Demo" },
  { type: "Videos", label: "Product Demo Video Script", date: "Apr 12", color: "bg-sky-50 text-sky-400", icon: Video, size: "16:9", projectLabel: "Demo" },
  { type: "Images", label: "Twitter Header — Brand Refresh", date: "Apr 11", color: "bg-violet-50 text-violet-400", icon: Image, size: "1500×500", projectLabel: "Demo" },
];

const assetTypeColorMap: Record<AssetType, { bg: string; icon: typeof Image; label: string }> = {
  IMAGE:    { bg: "bg-violet-50 text-violet-400", icon: Image,    label: "Images" },
  EMAIL:    { bg: "bg-amber-50 text-amber-400",   icon: Mail,     label: "Emails" },
  BROCHURE: { bg: "bg-emerald-50 text-emerald-400", icon: Bookmark, label: "Brochures" },
  BANNER:   { bg: "bg-sky-50 text-sky-400",       icon: Image,    label: "Images" },
  REPORT:   { bg: "bg-pink-50 text-pink-400",     icon: Bookmark, label: "Brochures" },
};

const filterOptions: FilterType[] = ["All", "Images", "Brochures", "Emails", "Videos"];

export default function AssetsPage() {
  const { projects, assets: projectAssets, activeProjectId } = useProject();
  const [filter, setFilter] = useState<FilterType>("All");
  const [projectFilter, setProjectFilter] = useState<string>("all");

  const selectedProject = projects.find((p) => p.id === projectFilter) ?? null;

  const dynamicAssets = projectAssets.map((a) => {
    const meta = assetTypeColorMap[a.type];
    const project = projects.find((p) => p.id === a.projectId);
    return {
      type: meta.label,
      label: a.name,
      date: a.createdAt,
      color: meta.bg,
      icon: meta.icon,
      size: a.type,
      projectLabel: project?.name ?? "Unknown",
      projectId: a.projectId,
    };
  });

  const allAssets = [...dynamicAssets, ...MOCK_ASSETS];

  const filtered = allAssets.filter((a) => {
    const typeMatch = filter === "All" || a.type === filter;
    const projMatch = projectFilter === "all" || a.projectLabel === selectedProject?.name || a.projectLabel === "Demo" && projectFilter === "demo";
    return typeMatch && projMatch;
  });

  return (
    <DashboardLayout title="Assets">
      <div className="px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#111827]">Generated Assets</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">All your AI-created content, ready to download.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <Filter className="w-4 h-4" />
            <span>{filtered.length} assets</span>
          </div>
        </div>

        {/* Project filter */}
        {projects.length > 0 && (
          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => setProjectFilter("all")}
              className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-semibold border transition-colors ${projectFilter === "all" ? "bg-[#111827] text-white border-[#111827]" : "bg-white border-[#E2E4EA] text-[#374151] hover:border-[#6B4EFF]/30"}`}
            >
              <FolderOpen className="w-3.5 h-3.5" /> All Projects
            </button>
            {projects.map((p) => (
              <button
                key={p.id}
                onClick={() => setProjectFilter(p.id)}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-semibold border transition-colors ${projectFilter === p.id ? "bg-[#6B4EFF] text-white border-[#6B4EFF]" : "bg-white border-[#E2E4EA] text-[#374151] hover:border-[#6B4EFF]/30"}`}
              >
                {p.logo ? (
                  <img src={p.logo} alt="" className="w-3.5 h-3.5 object-contain rounded" />
                ) : (
                  <Building2 className="w-3.5 h-3.5" />
                )}
                {p.name}
              </button>
            ))}
          </div>
        )}

        {/* Type filters */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              data-testid={`asset-filter-${opt.toLowerCase()}`}
              className={`text-sm px-3 py-1.5 rounded-full font-medium transition-colors ${filter === opt ? "bg-[#EEE9FF] text-[#6B4EFF]" : "bg-white border border-[#E2E4EA] text-[#374151] hover:border-[#6B4EFF]/30"}`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((asset, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              data-testid={`asset-card-${idx}`}
            >
              <div className={`h-32 flex flex-col items-center justify-center gap-2 ${asset.color}`}>
                <asset.icon className="w-10 h-10 opacity-50" />
                <span className="text-xs font-bold opacity-35 uppercase tracking-widest">{asset.type}</span>
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-[#374151] leading-snug mb-1">{asset.label}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">{asset.date}</p>
                    <p className="text-xs text-[#6B4EFF] font-medium">{asset.projectLabel}</p>
                  </div>
                  <button
                    className="w-7 h-7 bg-[#F5F6FA] border border-[#E2E4EA] rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#EEE9FF] hover:border-[#6B4EFF]/30"
                    data-testid={`download-asset-${idx}`}
                  >
                    <Download className="w-3.5 h-3.5 text-[#6B4EFF]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="w-12 h-12 bg-[#F5F6FA] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <FolderOpen className="w-6 h-6 text-[#C4C9D4]" />
            </div>
            <p className="text-sm font-semibold text-[#374151]">No assets yet</p>
            <p className="text-xs text-[#9CA3AF] mt-1">Generate assets from the Command Center.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
