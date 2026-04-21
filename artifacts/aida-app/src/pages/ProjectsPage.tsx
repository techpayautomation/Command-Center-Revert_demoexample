import { useState } from "react";
import { Plus, Building2, FolderOpen, Image, CheckCircle2, Zap, Clock, ArrowRight, MoreHorizontal } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import CreateProjectModal from "@/components/CreateProjectModal";
import { useProject, Project } from "@/context/ProjectContext";

const INDUSTRY_COLORS: Record<string, string> = {
  Technology:    "text-violet-600 bg-violet-50 border-violet-200",
  Healthcare:    "text-emerald-600 bg-emerald-50 border-emerald-200",
  Finance:       "text-sky-600 bg-sky-50 border-sky-200",
  Retail:        "text-amber-600 bg-amber-50 border-amber-200",
  Manufacturing: "text-orange-600 bg-orange-50 border-orange-200",
  Other:         "text-gray-600 bg-gray-50 border-gray-200",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function ProjectCard({ project }: { project: Project }) {
  const { activeProjectId, setActiveProjectId, assets } = useProject();
  const isActive = project.id === activeProjectId;
  const assetCount = assets.filter((a) => a.projectId === project.id).length;
  const industryClass = INDUSTRY_COLORS[project.industry] ?? INDUSTRY_COLORS["Other"];

  return (
    <div
      className="bg-white border rounded-2xl p-5 shadow-sm transition-all duration-250 hover:-translate-y-1 group flex flex-col gap-4"
      style={{
        borderColor: isActive ? "rgba(107,78,255,0.35)" : "#E2E4EA",
        boxShadow: isActive
          ? "0 0 0 1px rgba(107,78,255,0.15), 0 8px 24px rgba(107,78,255,0.10)"
          : "0 1px 4px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(107,78,255,0.10)";
          (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(107,78,255,0.2)";
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)";
          (e.currentTarget as HTMLDivElement).style.borderColor = "#E2E4EA";
        }
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Logo / Initials */}
          {project.logo ? (
            <img
              src={project.logo}
              alt={project.companyName}
              className="w-11 h-11 object-contain rounded-xl border border-[#E2E4EA] flex-shrink-0 bg-white"
            />
          ) : (
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: project.brandColor + "22", border: `1px solid ${project.brandColor}33` }}
            >
              <Building2 className="w-5 h-5" style={{ color: project.brandColor }} />
            </div>
          )}

          <div className="min-w-0">
            <p className="text-sm font-bold text-[#111827] leading-tight truncate">{project.name}</p>
            <p className="text-xs text-[#6B7280] truncate mt-0.5">{project.companyName}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {isActive && (
            <span className="flex items-center gap-1 text-xs font-semibold text-[#6B4EFF] bg-[#EEE9FF] px-2 py-0.5 rounded-full border border-[#6B4EFF]/20">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Active
            </span>
          )}
          <button className="w-7 h-7 flex items-center justify-center rounded-lg text-[#C4C9D4] hover:text-[#374151] hover:bg-[#F5F6FA] transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {project.industry && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${industryClass}`}>
            {project.industry}
          </span>
        )}
        {project.targetAudience && (
          <span className="text-xs font-medium text-[#6B7280] bg-[#F5F6FA] border border-[#E2E4EA] px-2 py-0.5 rounded truncate max-w-[160px]">
            {project.targetAudience}
          </span>
        )}
      </div>

      {/* Description */}
      {project.description && (
        <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2">{project.description}</p>
      )}

      {/* Stats row */}
      <div className="flex items-center gap-4 text-xs text-[#9CA3AF]">
        <div className="flex items-center gap-1.5">
          <Image className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#374151]">{assetCount}</span>
          <span>assets</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>{timeAgo(project.createdAt)}</span>
        </div>
        {/* Brand colour swatch */}
        <div className="flex items-center gap-1.5 ml-auto">
          <div
            className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: project.brandColor }}
          />
          <span className="font-mono text-[10px]">{project.brandColor}</span>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-between pt-1 border-t border-[#F5F6FA] mt-auto">
        {isActive ? (
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Currently Active
          </div>
        ) : (
          <button
            onClick={() => setActiveProjectId(project.id)}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#6B4EFF] hover:underline transition-colors"
            data-testid={`set-active-${project.id}`}
          >
            <Zap className="w-3.5 h-3.5" />
            Set as Active
          </button>
        )}
        <button className="flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-[#374151] transition-colors opacity-0 group-hover:opacity-100">
          Open <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const { projects } = useProject();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {showModal && <CreateProjectModal onClose={() => setShowModal(false)} />}

      <DashboardLayout title="Projects">
        <div className="px-6 lg:px-8 py-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-7">
            <div>
              <h2 className="text-xl font-bold text-[#111827]">All Projects</h2>
              <p className="text-sm text-[#6B7280] mt-0.5">
                {projects.length === 0
                  ? "No projects yet — create your first to get started."
                  : `${projects.length} project${projects.length === 1 ? "" : "s"} · Set one as active to start generating.`}
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all duration-150 hover:shadow-[0_4px_14px_rgba(107,78,255,.4)] hover:scale-[1.02]"
              data-testid="button-new-project"
            >
              <Plus className="w-4 h-4" />
              Create Project
            </button>
          </div>

          {/* Empty state */}
          {projects.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div
                className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
                style={{ background: "linear-gradient(135deg,#EEE9FF,#F5F6FA)" }}
              >
                <FolderOpen className="w-9 h-9 text-[#6B4EFF]" />
              </div>
              <h3 className="text-base font-bold text-[#111827] mb-2">No projects yet</h3>
              <p className="text-sm text-[#6B7280] max-w-xs mb-6">
                Create your first project to organise campaigns, assets, and briefs in one place.
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 bg-[#6B4EFF] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.4)]"
                data-testid="button-create-first-project"
              >
                <Plus className="w-4 h-4" />
                Create First Project
              </button>
            </div>
          )}

          {/* Project grid */}
          {projects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}

              {/* New project card */}
              <button
                onClick={() => setShowModal(true)}
                className="border-2 border-dashed border-[#E2E4EA] rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/20 transition-all duration-200 min-h-[200px] group"
                data-testid="button-add-project-card"
              >
                <div className="w-11 h-11 bg-[#EEE9FF] rounded-xl flex items-center justify-center group-hover:bg-[#6B4EFF] transition-colors duration-200">
                  <Plus className="w-5 h-5 text-[#6B4EFF] group-hover:text-white transition-colors duration-200" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-[#6B4EFF]">New Project</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">Set up a new workspace</p>
                </div>
              </button>
            </div>
          )}
        </div>
      </DashboardLayout>
    </>
  );
}
