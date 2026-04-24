import { useState } from "react";
import { Plus, Library, FolderKanban, Building2, ExternalLink } from "lucide-react";
import { useBrand, Brand, Project } from "@/context/BrandContext";
import BrandLibraryTab from "./BrandLibraryTab";
import ProjectWorkspace from "./ProjectWorkspace";
import CreateProjectModal from "./CreateProjectModal";
import CapabilityGrid, { Capability } from "./CapabilityGrid";
import CapabilityIframe from "./CapabilityIframe";

type Tab = "projects" | "library";
type ProjectView = "grid" | "iframe" | "workspace";

interface Props { brand: Brand; }

export default function BrandWorkspace({ brand }: Props) {
  const { brandProjects, activeProjectId, setActiveProjectId, getProjectAssets, createProject } = useBrand();
  const [tab, setTab] = useState<Tab>("projects");
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [projectView, setProjectView] = useState<ProjectView>("grid");
  const [activeCapability, setActiveCapability] = useState<Capability | null>(null);

  const activeProject = brandProjects.find((p) => p.id === activeProjectId) ?? null;

  const handleCapabilitySelect = (capability: Capability) => {
    const project = createProject({
      brandId: brand.id,
      name: capability.projectName,
      objective: capability.description,
      targetAudience: "",
      channels: [],
      startDate: "",
      endDate: "",
    });
    setActiveCapability(capability);
    setProjectView("iframe");
  };

  const handleSelectProject = (id: string) => {
    setActiveProjectId(id);
    setProjectView("workspace");
    setActiveCapability(null);
  };

  const handleIframeBack = () => {
    setProjectView("grid");
    setActiveCapability(null);
    setActiveProjectId(null);
  };

  const handleIframeClose = () => {
    setProjectView(brandProjects.length > 0 ? "grid" : "grid");
    setActiveCapability(null);
  };

  const mainView: ProjectView = activeProject && projectView === "workspace"
    ? "workspace"
    : projectView === "iframe" && activeCapability
    ? "iframe"
    : "grid";

  return (
    <>
      {showCreateProject && (
        <CreateProjectModal brandId={brand.id} onClose={() => setShowCreateProject(false)} />
      )}

      <div className="flex flex-col h-full">
        {/* Brand header */}
        <div className="flex-shrink-0 bg-white rounded-2xl border border-[#E2E4EA] px-5 py-3.5 mb-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            {brand.logo ? (
              <img src={brand.logo} alt={brand.name} className="w-10 h-10 rounded-xl object-contain border border-[#E2E4EA]" />
            ) : (
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: brand.brandColor + "22" }}>
                <Building2 className="w-5 h-5" style={{ color: brand.brandColor }} />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-[#111827]">{brand.name}</h2>
                {brand.industry && (
                  <span className="text-[10px] font-semibold text-[#6B4EFF] bg-[#EEE9FF] border border-[#6B4EFF]/20 px-2 py-0.5 rounded-full">{brand.industry}</span>
                )}
              </div>
              {brand.description && (
                <p className="text-xs text-[#9CA3AF] mt-0.5 max-w-md line-clamp-1">{brand.description}</p>
              )}
            </div>
          </div>
          {brand.websiteUrl && (
            <a href={brand.websiteUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-[#6B4EFF] hover:underline">
              <ExternalLink className="w-3 h-3" />
              Website
            </a>
          )}
        </div>

        {/* Tab selector */}
        <div className="flex-shrink-0 flex gap-1 bg-white rounded-xl border border-[#E2E4EA] p-0.5 mb-4 shadow-sm">
          {([
            { id: "projects" as Tab, label: "Projects", icon: FolderKanban },
            { id: "library"  as Tab, label: "Brand Library", icon: Library },
          ] as { id: Tab; label: string; icon: React.FC<{ className?: string }> }[]).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2 rounded-lg transition-all"
              style={tab === id
                ? { background: "linear-gradient(135deg,#6B4EFF,#9B7DFF)", color: "#fff", boxShadow: "0 2px 8px rgba(107,78,255,0.25)" }
                : { color: "#9CA3AF" }}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {tab === "library" ? (
            <div className="h-full bg-white rounded-2xl border border-[#E2E4EA] overflow-hidden shadow-sm">
              <BrandLibraryTab brand={brand} />
            </div>
          ) : (
            <div className="flex gap-4 h-full">
              {/* Projects sidebar — hide when viewing iframe full-width */}
              {mainView !== "iframe" && (
                <div className="w-52 flex-shrink-0 flex flex-col gap-2">
                  <button
                    onClick={() => setShowCreateProject(true)}
                    className="flex items-center gap-2 w-full bg-[#6B4EFF] text-white text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-[#5a3de8] transition-all hover:shadow-[0_4px_14px_rgba(107,78,255,.35)]"
                  >
                    <Plus className="w-4 h-4" />
                    Create Project
                  </button>

                  {brandProjects.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-dashed border-[#E2E4EA] p-4 text-center flex-1 flex flex-col items-center justify-center gap-2">
                      <FolderKanban className="w-6 h-6 text-[#C4C9D4]" />
                      <p className="text-[11px] text-[#9CA3AF] leading-relaxed">Click a capability to create a project and begin.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5 overflow-y-auto flex-1">
                      {brandProjects.map((p) => (
                        <ProjectListItem
                          key={p.id}
                          project={p}
                          isActive={p.id === activeProjectId && mainView === "workspace"}
                          assetCount={getProjectAssets(p.id).length}
                          onClick={() => handleSelectProject(p.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Main content area */}
              <div className="flex-1 min-w-0 h-full relative">
                {mainView === "grid" && (
                  <div className="h-full bg-white rounded-2xl border border-[#E2E4EA] overflow-hidden shadow-sm page-enter">
                    <CapabilityGrid onSelect={handleCapabilitySelect} />
                  </div>
                )}

                {mainView === "iframe" && activeCapability && (
                  <div className="h-full page-enter">
                    <CapabilityIframe
                      capability={activeCapability}
                      brandName={brand.name}
                      brandLogo={brand.logo}
                      brandColor={brand.brandColor}
                      projectName={activeCapability.projectName}
                      onBack={handleIframeBack}
                      onClose={handleIframeClose}
                    />
                  </div>
                )}

                {mainView === "workspace" && activeProject && (
                  <ProjectWorkspace project={activeProject} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function ProjectListItem({ project, isActive, assetCount, onClick }: {
  project: Project; isActive: boolean; assetCount: number; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-3 py-2.5 rounded-xl border transition-all"
      style={isActive
        ? { background: "#EEE9FF", borderColor: "rgba(107,78,255,0.3)", boxShadow: "0 0 0 1px rgba(107,78,255,0.1)" }
        : { background: "#fff", borderColor: "#E2E4EA" }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold truncate" style={{ color: isActive ? "#6B4EFF" : "#111827" }}>{project.name}</p>
          {project.objective && (
            <p className="text-[10px] text-[#9CA3AF] mt-0.5 truncate">{project.objective}</p>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          {isActive && <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
          {assetCount > 0 && (
            <span className="text-[10px] text-[#9CA3AF] bg-[#F5F6FA] px-1.5 py-0.5 rounded-full border border-[#E2E4EA]">{assetCount}</span>
          )}
        </div>
      </div>
    </button>
  );
}
