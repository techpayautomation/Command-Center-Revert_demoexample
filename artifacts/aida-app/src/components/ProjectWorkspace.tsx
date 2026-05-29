import { useState } from "react";
import { MessageSquare, FolderOpen, Calendar, Users, Hash, ChevronRight } from "lucide-react";
import { useBrand, Project } from "@/context/BrandContext";
import CampaignBuilder from "./CampaignBuilder";
import ProjectAssetsTab from "./ProjectAssetsTab";

type Tab = "builder" | "assets";

interface Props { project: Project; }

export default function ProjectWorkspace({ project }: Props) {
  const [tab, setTab] = useState<Tab>("builder");
  const { getProjectAssets } = useBrand();
  const assetCount = getProjectAssets(project.id).length;

  const channelColors: Record<string, string> = {
    Social: "text-emerald-700 bg-emerald-50 border-emerald-200",
    Email: "text-sky-600 bg-sky-50 border-sky-200",
    Website: "text-emerald-600 bg-emerald-50 border-emerald-200",
    Ads: "text-amber-600 bg-amber-50 border-amber-200",
  };

  return (
    <div className="flex flex-col h-full bg-[#F5F6FA] rounded-2xl overflow-hidden border border-[#E2E4EA]">
      {/* Project header */}
      <div className="flex-shrink-0 bg-white border-b border-[#E2E4EA] px-5 py-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF] mb-0.5">
              <span>Projects</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[#374151] font-medium truncate">{project.name}</span>
            </div>
            <h3 className="text-sm font-bold text-[#111827] truncate">{project.name}</h3>
            {project.objective && (
              <p className="text-xs text-[#6B7280] mt-0.5 line-clamp-1">{project.objective}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-1.5 flex-shrink-0 text-xs text-[#9CA3AF]">
            {project.targetAudience && (
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span className="text-[#6B7280] max-w-[140px] truncate">{project.targetAudience}</span>
              </div>
            )}
            {(project.startDate || project.endDate) && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{project.startDate || "—"} → {project.endDate || "—"}</span>
              </div>
            )}
          </div>
        </div>

        {/* Channels */}
        {project.channels.length > 0 && (
          <div className="flex items-center gap-2 mt-2">
            <Hash className="w-3 h-3 text-[#C4C9D4]" />
            {project.channels.map((ch) => (
              <span key={ch} className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${channelColors[ch] ?? "text-gray-600 bg-gray-50 border-gray-200"}`}>{ch}</span>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mt-3 bg-[#F5F6FA] rounded-xl p-0.5">
          {([
            { id: "builder" as Tab, label: "Campaign Builder", icon: MessageSquare },
            { id: "assets"  as Tab, label: `Project Assets${assetCount > 0 ? ` (${assetCount})` : ""}`, icon: FolderOpen },
          ] as { id: Tab; label: string; icon: React.FC<{ className?: string }> }[]).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-1.5 rounded-lg transition-all"
              style={tab === id
                ? { background: "#fff", color: "#1A7340", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }
                : { color: "#9CA3AF" }}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab body */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {tab === "builder" ? (
          <CampaignBuilder projectId={project.id} />
        ) : (
          <ProjectAssetsTab projectId={project.id} />
        )}
      </div>
    </div>
  );
}
